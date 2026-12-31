import { site } from '../config/site';

/** Client logo if configured, otherwise the built-in SVG mark. */
export function BrandMark({ size = 40 }: { size?: number }) {
  if (site.logoUrl) {
    return (
      <img
        src={site.logoUrl}
        alt={site.brandName}
        height={size}
        className="w-auto rounded-control object-contain"
      />
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role="img"
      aria-label={site.brandName}
    >
      <rect width="48" height="48" rx="10" fill="#1B3A5C" />
      <path d="M8 38 17 18l9 20" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M22 29 31 9l9 20" fill="none" stroke="#F5B82E" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Brand lockup for header and footer. When the client logo is configured it
 * is shown on its own; otherwise the mark sits beside the two-line wordmark.
 */
export function BrandLockup({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  if (site.logoUrl) {
    return (
      <img
        src={site.logoUrl}
        alt={site.brandName}
        height={40}
        className="w-auto max-w-[140px] object-contain"
      />
    );
  }
  const nameClass = theme === 'dark' ? 'text-white' : 'text-ink';
  const subClass = theme === 'dark' ? 'text-white/70' : 'text-ink-soft';
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark size={40} />
      <span className="leading-tight">
        <span className={`block font-heading text-base font-extrabold ${nameClass}`}>Abroad Aspirants</span>
        <span className={`block text-sm ${subClass}`}>Consultancy</span>
      </span>
    </span>
  );
}
