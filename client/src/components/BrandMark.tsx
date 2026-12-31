import { site } from '../config/site';

/** Client logo if configured, otherwise the built-in SVG mark. */
export function BrandMark({ size = 40 }: { size?: number }) {
  if (site.logoUrl) {
    return (
      <img
        src={site.logoUrl}
        alt={site.brandName}
        width={size}
        height={size}
        className="rounded-control object-contain"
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
      <rect width="48" height="48" rx="10" fill="#0B5D4B" />
      <path d="M8 38 17 18l9 20" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M22 29 31 9l9 20" fill="none" stroke="#F6B40E" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** Mark plus the two-line wordmark: "Abroad Aspirants" bold, "Consultancy" smaller. */
export function BrandLockup() {
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark size={40} />
      <span className="leading-tight">
        <span className="block font-heading text-base font-extrabold text-ink">Abroad Aspirants</span>
        <span className="block text-sm text-ink-soft">Consultancy</span>
      </span>
    </span>
  );
}
