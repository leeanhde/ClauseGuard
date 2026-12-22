import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, ShieldCheck } from 'lucide-react';
import { solveBrowserChallenge } from '../utils/powSolver.ts';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
        }
      ) => string;
      reset?: (widgetId: string) => void;
      remove?: (widgetId: string) => void;
    };
  }
}

export interface BotVerificationResult {
  turnstileToken?: string;
  botChallengeToken?: string;
  botChallengeSolution?: string;
}

interface TurnstileHookProps {
  resetNonce: number;
  highlightWarning?: boolean;
  onVerified: (proof: BotVerificationResult | null) => void;
}

/**
 * Dual-mode Human Verification Gate:
 * - When VITE_TURNSTILE_SITE_KEY is configured, renders Cloudflare Turnstile (theme: auto).
 * - Otherwise, renders ClauseGuard's built-in interactive Proof-of-Work Human Check
 *   backed by signed, single-use challenges from GET /api/scan-challenge.
 */
export function TurnstileHook({
  resetNonce,
  highlightWarning = false,
  onVerified,
}: TurnstileHookProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);
  const siteKey = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim();

  const [powStatus, setPowStatus] = useState<'idle' | 'verifying' | 'verified' | 'error'>('idle');
  const [powError, setPowError] = useState<string | null>(null);

  // Reset verification state after each scan attempt so single-use tokens are refreshed
  useEffect(() => {
    if (resetNonce === 0) return;
    onVerified(null);
    if (siteKey) {
      if (widgetIdRef.current && window.turnstile?.reset) {
        window.turnstile.reset(widgetIdRef.current);
      }
    } else {
      setPowStatus('idle');
      setPowError(null);
    }
  }, [resetNonce, siteKey, onVerified]);

  // Cloudflare Turnstile mode (production edge protection)
  useEffect(() => {
    if (!siteKey) return;

    const renderWidget = () => {
      if (!containerRef.current || !window.turnstile) return;
      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'auto',
        callback: (token) => onVerified({ turnstileToken: token }),
        'expired-callback': () => onVerified(null),
        'error-callback': () => onVerified(null),
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src*="challenges.cloudflare.com/turnstile"]'
      );
      if (existingScript) {
        existingScript.addEventListener('load', renderWidget, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.onload = renderWidget;
        document.head.appendChild(script);
      }
    }

    return () => {
      if (widgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = undefined;
      }
    };
  }, [siteKey, onVerified]);

  const handleBuiltInVerify = async () => {
    if (powStatus === 'verifying' || powStatus === 'verified') return;
    setPowStatus('verifying');
    setPowError(null);

    try {
      const res = await fetch('/api/scan-challenge', { cache: 'no-store' });
      const data = (await res.json()) as {
        token?: string;
        nonce?: string;
        difficulty?: number;
        error?: string;
      };
      if (!res.ok || !data.token || !data.nonce || typeof data.difficulty !== 'number') {
        throw new Error(data.error || 'Unable to start verification. Please retry.');
      }

      const solution = await solveBrowserChallenge(data.nonce, data.difficulty);
      onVerified({
        botChallengeToken: data.token,
        botChallengeSolution: solution,
      });
      setPowStatus('verified');
    } catch (err) {
      onVerified(null);
      setPowStatus('error');
      setPowError(err instanceof Error ? err.message : 'Verification failed. Please retry.');
    }
  };

  if (siteKey) {
    return (
      <div
        className={`rounded-xl p-3 flex flex-col items-center justify-center border transition-colors ${
          highlightWarning
            ? 'border-amber-400 dark:border-amber-600 bg-amber-50/50 dark:bg-amber-950/30'
            : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60'
        }`}
      >
        <div ref={containerRef} />
      </div>
    );
  }

  return (
    <div
      data-testid="human-verification-gate"
      className={`rounded-xl px-4 py-3 border transition-colors ${
        powStatus === 'verified'
          ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/80'
          : highlightWarning
            ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-400 dark:border-amber-600'
            : 'bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          data-testid="human-verify-checkbox"
          onClick={handleBuiltInVerify}
          disabled={powStatus === 'verifying' || powStatus === 'verified'}
          aria-pressed={powStatus === 'verified'}
          className="inline-flex items-center gap-3 text-left cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 rounded-md"
        >
          <span
            className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
              powStatus === 'verified'
                ? 'bg-emerald-600 dark:bg-emerald-500 border-emerald-600 dark:border-emerald-500 text-white dark:text-slate-950'
                : powStatus === 'verifying'
                  ? 'border-emerald-500 bg-white dark:bg-slate-900'
                  : 'border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 hover:border-slate-900 dark:hover:border-emerald-400'
            }`}
          >
            {powStatus === 'verified' ? (
              <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
            ) : powStatus === 'verifying' ? (
              <Loader2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-spin" aria-hidden="true" />
            ) : null}
          </span>

          <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
            {powStatus === 'verified'
              ? 'Human verified — ready to scan'
              : powStatus === 'verifying'
                ? 'Verifying browser...'
                : 'Verify you are human before scanning'}
          </span>
        </button>

        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <span className="hidden sm:inline">Anti-Spam Shield</span>
        </span>
      </div>

      {powError && (
        <p className="mt-2 text-xs text-red-700 dark:text-red-300">{powError}</p>
      )}
    </div>
  );
}
