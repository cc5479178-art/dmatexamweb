import { useState } from 'react';
import { Image } from 'lucide-react';

/** Image with a branded mist panel fallback. Never renders a broken image icon. */
export function SmartImage({
  src,
  alt,
  className = '',
  credit,
}: {
  src: string;
  alt: string;
  className?: string;
  credit?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`texture-grid flex items-center justify-center bg-mist ${className}`} role="img" aria-label={alt}>
        <span className="flex flex-col items-center gap-2 p-6 text-ink-soft">
          <Image size={28} strokeWidth={1.5} aria-hidden="true" />
          <span className="text-xs font-bold text-navy">Abroad Aspirants · dMAT Prep 2027</span>
        </span>
      </div>
    );
  }
  return (
    <figure className={className}>
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      {credit && <figcaption className="mt-1 text-xs text-ink-soft">{credit}</figcaption>}
    </figure>
  );
}
