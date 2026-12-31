import { useState } from 'react';

/** Image with a mist panel fallback. Never renders a broken image icon. */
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
      <div className={`flex items-center justify-center bg-mist text-sm text-ink-soft ${className}`} role="img" aria-label={alt}>
        Image unavailable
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
