import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import multer from 'multer';
import { analyzeContractWithGemini } from './gemini.ts';
import { filterAndSortFindings } from './filter.ts';
import { encryptFindings, decryptFindings } from './crypto.ts';
import {
  createPolarCheckoutSession,
  verifyPolarCheckoutForReport,
  activatePolarLicenseKey,
  isPolarConfigured,
} from './polar.ts';
import { SlidingWindowRateLimiter } from './rateLimit.ts';
import { verifyPolarWebhookSignature } from './polarWebhook.ts';
import { ALL_CLAUSE_SLUGS } from '../src/data/clauseSlugs.ts';
import type { LockedTeaser, ScanApiResponse, UnlockApiResponse } from '../shared/types.ts';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_TEXT_LENGTH = 250_000;
const DEFAULT_SCAN_LIMIT = process.env.NODE_ENV === 'production' ? 20 : 120;
const SCAN_LIMIT_PER_HOUR = Math.max(
  1,
  Number.parseInt(process.env.SCAN_RATE_LIMIT_PER_HOUR || '', 10) || DEFAULT_SCAN_LIMIT
);

// Strictly RAM-only upload handling — never writes uploaded files to disk
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES, files: 1 },
});

function buildAllowedOrigins(): Set<string> {
  const origins = new Set<string>();
  const configured = process.env.FRONTEND_ORIGIN?.trim();
  if (configured) {
    origins.add(configured.replace(/\/$/, ''));
  }
  const appUrl = process.env.APP_URL?.trim();
  if (appUrl && appUrl !== 'MY_APP_URL') {
    origins.add(appUrl.replace(/\/$/, ''));
  }
  if (process.env.NODE_ENV !== 'production') {
    origins.add('http://localhost:3000');
    origins.add('http://127.0.0.1:3000');
  }
  return origins;
}

async function verifyTurnstile(token: string | undefined, remoteIp?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  // Automatically bypassed in local dev when TURNSTILE_SECRET_KEY is unset
  if (!secret || secret === '0x4AAAAAAA_xxx') {
    return true;
  }
  if (!token || typeof token !== 'string') {
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.set('secret', secret);
    formData.set('response', token);
    if (remoteIp) formData.set('remoteip', remoteIp);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

function isPdfMagicBytes(buffer: Buffer): boolean {
  return buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-';
}

export function createApiApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = buildAllowedOrigins();

  app.use(
    '/api',
    cors({
      origin(origin, callback) {
        // Same-origin or server-to-server requests without Origin header
        if (!origin) return callback(null, true);
        const normalized = origin.replace(/\/$/, '');
        if (allowedOrigins.has(normalized)) {
          return callback(null, true);
        }
        // Allow AI Studio preview origins in non-production preview mode
        if (
          process.env.NODE_ENV !== 'production' &&
          (normalized.endsWith('.run.app') ||
            normalized.startsWith('http://localhost:') ||
            normalized.startsWith('http://127.0.0.1:'))
        ) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS policy.'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    })
  );

  const scanRateLimiter = new SlidingWindowRateLimiter({
    maxRequests: SCAN_LIMIT_PER_HOUR,
    windowMs: 60 * 60 * 1000, // 1 hour
  });

  const resolvePublicBaseUrl = (req: Request): string => {
    const configured =
      process.env.FRONTEND_ORIGIN?.trim() ||
      (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.trim()
        : '');
    if (configured) {
      return configured.replace(/\/$/, '');
    }
    return `${req.protocol}://${req.get('host')}`;
  };

  // Dynamic robots.txt for search engines
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolvePublicBaseUrl(req);
    res
      .type('text/plain; charset=utf-8')
      .set('Cache-Control', 'public, max-age=3600')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // Dynamic XML sitemap covering core routes + all 24 pSEO clause guides
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolvePublicBaseUrl(req);
    const today = new Date().toISOString().slice(0, 10);
    const staticRoutes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/clauses', priority: '0.9', changefreq: 'weekly' },
      { path: '/terms', priority: '0.3', changefreq: 'monthly' },
      { path: '/privacy', priority: '0.3', changefreq: 'monthly' },
      { path: '/refund', priority: '0.3', changefreq: 'monthly' },
    ];
    const clauseRoutes = ALL_CLAUSE_SLUGS.map((slug) => ({
      path: `/clauses/${slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    }));

    const urls = [...staticRoutes, ...clauseRoutes]
      .map(
        (entry) =>
          `  <url>\n    <loc>${baseUrl}${entry.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
      )
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    res.type('application/xml; charset=utf-8').set('Cache-Control', 'public, max-age=3600').send(xml);
  });

  // Polar.sh Standard Webhooks endpoint — mounted with express.raw BEFORE express.json()
  // so HMAC-SHA256 verification hashes the exact raw payload bytes.
  app.post(
    '/api/webhooks/polar',
    express.raw({ type: 'application/json', limit: '1mb' }),
    (req: Request, res: Response) => {
      const rawBody = Buffer.isBuffer(req.body)
        ? req.body
        : typeof req.body === 'string'
          ? Buffer.from(req.body, 'utf8')
          : Buffer.from('');

      const verification = verifyPolarWebhookSignature({
        rawBody,
        webhookId: req.header('webhook-id'),
        webhookTimestamp: req.header('webhook-timestamp'),
        webhookSignature: req.header('webhook-signature'),
        secret: process.env.POLAR_WEBHOOK_SECRET?.trim(),
      });

      if (!verification.valid) {
        res.status(401).json({ error: verification.reason || 'Invalid webhook signature.' });
        return;
      }

      try {
        const parsed = JSON.parse(rawBody.toString('utf8')) as { type?: string };
        const eventType = typeof parsed?.type === 'string' ? parsed.type : 'unknown';
        // Stateless zero-retention architecture: log event type only (never PII or customer emails)
        console.info(`[ClauseGuard] Verified Polar webhook event: ${eventType}`);
        res.status(200).json({ received: true, event_type: eventType });
      } catch {
        res.status(400).json({ error: 'Invalid JSON payload in verified webhook.' });
      }
    }
  );

  app.use('/api', express.json({ limit: '2mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      dev_mode: process.env.NODE_ENV !== 'production',
      polar_configured: isPolarConfigured(),
      turnstile_enabled: Boolean(
        process.env.TURNSTILE_SECRET_KEY &&
          process.env.TURNSTILE_SECRET_KEY !== '0x4AAAAAAA_xxx'
      ),
    });
  });

  app.post(
    '/api/scan',
    (req: Request, res: Response, next: NextFunction) => {
      const contentType = req.headers['content-type'] || '';
      if (contentType.includes('multipart/form-data')) {
        upload.single('file')(req, res, (err) => {
          if (err) {
            const msg =
              err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE'
                ? 'File exceeds the 10MB maximum upload size.'
                : 'Failed to process uploaded PDF in memory.';
            res.status(400).json({ error: msg });
            return;
          }
          next();
        });
      } else {
        next();
      }
    },
    async (req: Request, res: Response) => {
      try {
        const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
        const rateDecision = scanRateLimiter.check(clientIp);
        if (!rateDecision.allowed) {
          res.set('Retry-After', String(rateDecision.retryAfterSeconds));
          res.status(429).json({
            error: `Too many scan requests from this IP. Please retry in ${Math.ceil(
              rateDecision.retryAfterSeconds / 60
            )} minute(s).`,
          });
          return;
        }

        const turnstileToken =
          typeof req.body?.turnstileToken === 'string' ? req.body.turnstileToken : undefined;

        const turnstileOk = await verifyTurnstile(turnstileToken, req.ip);
        if (!turnstileOk) {
          res.status(403).json({
            error: 'Bot verification failed. Please complete the Turnstile check and retry.',
          });
          return;
        }

        const uploadedFile = req.file;
        let plainText: string | null = null;
        let pdfBuffer: Buffer | undefined;

        if (uploadedFile) {
          const consent = req.body?.scannedPdfConsent === 'true';
          if (!consent) {
            res.status(400).json({
              error: 'Explicit user consent is required before scanning a raw PDF in server RAM.',
            });
            return;
          }
          if (
            uploadedFile.mimetype !== 'application/pdf' &&
            !uploadedFile.originalname.toLowerCase().endsWith('.pdf')
          ) {
            res.status(400).json({ error: 'Only .PDF files are accepted for raw scanned fallback.' });
            return;
          }
          if (!isPdfMagicBytes(uploadedFile.buffer)) {
            res.status(400).json({ error: 'Uploaded file is not a valid PDF document.' });
            return;
          }
          pdfBuffer = uploadedFile.buffer;
        } else {
          const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
          if (text.length < 40) {
            res.status(400).json({
              error: 'Please provide at least 40 characters of contract text to run a risk scan.',
            });
            return;
          }
          if (text.length > MAX_TEXT_LENGTH) {
            res.status(400).json({
              error: 'Contract text exceeds the 250,000-character limit. Please upload a shorter section.',
            });
            return;
          }
          plainText = text;
        }

        const rawResult = await analyzeContractWithGemini({
          text: plainText ?? undefined,
          pdfBuffer,
        });

        // Immediately release PDF buffer reference from RAM
        pdfBuffer = undefined;

        if (!rawResult.is_valid_contract) {
          const emptyEnc = encryptFindings([]);
          const response: ScanApiResponse = {
            is_valid_contract: false,
            rejection_reason:
              rawResult.rejection_reason ||
              'This document does not appear to be a freelance, consulting, or independent contractor agreement.',
            contract_summary: {
              ...rawResult.contract_summary,
              high_risk_count: 0,
              medium_risk_count: 0,
              low_risk_count: 0,
              overall_risk_score: 0,
              risk_level: 'LOW',
            },
            free_finding: null,
            locked_teasers: [],
            report_hash: emptyEnc.report_hash,
            encrypted_report: emptyEnc.encrypted_report,
          };
          res.json(response);
          return;
        }

        // Run Normalized Fuzzy Hallucination Filter
        const filtered = filterAndSortFindings(rawResult.findings || [], plainText);
        const verifiedFindings = filtered.findings;

        // Compute AES-256-GCM encrypted report + SHA-256 hash
        const { encrypted_report, report_hash } = encryptFindings(verifiedFindings);

        const free_finding = verifiedFindings.length > 0 ? verifiedFindings[0] : null;
        const locked_teasers: LockedTeaser[] = verifiedFindings.slice(1).map((f) => ({
          severity: f.severity,
          category: f.category,
          finding_type: f.finding_type,
        }));

        const response: ScanApiResponse = {
          is_valid_contract: true,
          rejection_reason: null,
          contract_summary: {
            ...rawResult.contract_summary,
            high_risk_count: filtered.high_risk_count,
            medium_risk_count: filtered.medium_risk_count,
            low_risk_count: filtered.low_risk_count,
          },
          free_finding,
          locked_teasers,
          report_hash,
          encrypted_report,
        };

        res.json(response);
      } catch (err) {
        const rawMessage =
          err instanceof Error ? err.message : 'Unable to analyze the contract right now.';

        let status = 500;
        let message = rawMessage;

        if (rawMessage.includes('GEMINI_API_KEY')) {
          status = 503;
          console.warn('[ClauseGuard] /api/scan skipped: GEMINI_API_KEY is not configured.');
        } else if (
          rawMessage.includes('402') ||
          rawMessage.toLowerCase().includes('prepayment credits') ||
          rawMessage.toLowerCase().includes('payment_required')
        ) {
          status = 402;
          message =
            'Your Gemini API prepayment credits are depleted (HTTP 402). Top up billing at https://aistudio.google.com/projects or select a funded API key in Settings > Secrets, then retry.';
          console.warn('[ClauseGuard] /api/scan upstream billing required (402).');
        } else if (
          rawMessage.includes('401') ||
          rawMessage.includes('403') ||
          rawMessage.includes('API_KEY_INVALID') ||
          rawMessage.includes('UNAUTHENTICATED')
        ) {
          status = rawMessage.includes('401') ? 401 : 403;
          message =
            'Gemini API key was rejected (HTTP 401/403). Please verify your GEMINI_API_KEY in Settings > Secrets (valid Google AI Studio keys start with "AIza...").';
          console.warn(`[ClauseGuard] /api/scan upstream auth error (${status}).`);
        } else if (rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED')) {
          status = 429;
          message =
            'Gemini API rate limit or quota exceeded. Please retry in a moment or select a billing-enabled API key in Settings > Secrets.';
          console.warn('[ClauseGuard] /api/scan upstream rate limit (429).');
        } else {
          console.error('[ClauseGuard] /api/scan error:', err);
        }

        res.status(status).json({ error: message });
      }
    }
  );

  app.post('/api/checkout', async (req: Request, res: Response) => {
    try {
      const productType = req.body?.product_type;
      const reportHash = req.body?.report_hash;

      if (productType !== 'single' && productType !== 'pack3') {
        res.status(400).json({ error: 'product_type must be "single" or "pack3".' });
        return;
      }
      if (typeof reportHash !== 'string' || !/^[0-9a-f]{64}$/i.test(reportHash)) {
        res.status(400).json({ error: 'Valid 64-character report_hash is required.' });
        return;
      }

      const embedOrigin =
        process.env.FRONTEND_ORIGIN?.trim() ||
        process.env.APP_URL?.trim() ||
        `${req.protocol}://${req.get('host')}`;

      const result = await createPolarCheckoutSession({
        productType,
        reportHash,
        embedOrigin: embedOrigin.replace(/\/$/, ''),
      });

      res.json(result);
    } catch (err) {
      console.error('[ClauseGuard] /api/checkout error:', err);
      const message = err instanceof Error ? err.message : 'Failed to create checkout session.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/unlock', async (req: Request, res: Response) => {
    try {
      const { encrypted_report, report_hash, polar_checkout_id, license_key } = req.body ?? {};

      if (typeof encrypted_report !== 'string' || !encrypted_report) {
        res.status(400).json({ error: 'encrypted_report is required.' });
        return;
      }
      if (typeof report_hash !== 'string' || !/^[0-9a-f]{64}$/i.test(report_hash)) {
        res.status(400).json({ error: 'Valid report_hash is required.' });
        return;
      }

      let method: UnlockApiResponse['method'] = 'license_key';
      const trimmedKey = typeof license_key === 'string' ? license_key.trim() : '';
      const trimmedCheckoutId =
        typeof polar_checkout_id === 'string' ? polar_checkout_id.trim() : '';

      if (process.env.NODE_ENV !== 'production' && trimmedKey === 'TESTUNLOCK') {
        method = 'dev_bypass';
      } else if (trimmedCheckoutId) {
        await verifyPolarCheckoutForReport(trimmedCheckoutId, report_hash);
        method = 'polar_checkout';
      } else if (trimmedKey) {
        await activatePolarLicenseKey(trimmedKey, report_hash);
        method = 'license_key';
      } else {
        res.status(400).json({
          error: 'Provide a valid Polar checkout ID or 3-Scan License Key to unlock this report.',
        });
        return;
      }

      const findings = decryptFindings(encrypted_report, report_hash);
      const payload: UnlockApiResponse = { findings, method };
      res.json(payload);
    } catch (err) {
      console.error('[ClauseGuard] /api/unlock error:', err);
      const message = err instanceof Error ? err.message : 'Unable to unlock this report.';
      res.status(400).json({ error: message });
    }
  });

  // Error handler for CORS / JSON parse errors on /api
  app.use('/api', (err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(400).json({ error: err.message || 'Invalid API request.' });
  });

  return app;
}
