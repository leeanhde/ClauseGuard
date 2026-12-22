export const SITE_CONFIG = {
  brandName: 'ClauseGuard',
  domain:
    (import.meta.env.VITE_SITE_URL as string | undefined)?.trim().replace(/\/$/, '') ||
    'https://clauseguard.com',
  supportEmail:
    (import.meta.env.VITE_SUPPORT_EMAIL as string | undefined)?.trim() ||
    'support@clauseguard.com',
  operatorLegalName:
    (import.meta.env.VITE_OPERATOR_LEGAL_NAME as string | undefined)?.trim() ||
    '[Your Full Legal Name]',
  operatorCountry:
    (import.meta.env.VITE_OPERATOR_COUNTRY as string | undefined)?.trim() || 'Vietnam',
};
