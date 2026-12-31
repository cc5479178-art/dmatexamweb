/**
 * Renders shape identifiers as accessible inline SVG.
 * Shapes are original geometric figures — no copyrighted exam imagery.
 */
const SHAPES: Record<string, { svg: string; label: string }> = {
  circle: { svg: '<circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'empty circle' },
  'circle-filled': { svg: '<circle cx="30" cy="30" r="18" fill="currentColor"/>', label: 'filled circle' },
  'circle-dot': {
    svg: '<circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="30" r="5" fill="currentColor"/>',
    label: 'circle with centre dot',
  },
  square: { svg: '<rect x="14" y="14" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'empty square' },
  'square-filled': { svg: '<rect x="14" y="14" width="32" height="32" fill="currentColor"/>', label: 'filled square' },
  'square-dot': {
    svg: '<rect x="14" y="14" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="30" r="5" fill="currentColor"/>',
    label: 'square with centre dot',
  },
  diamond: { svg: '<path d="M30 10 L50 30 L30 50 L10 30 Z" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'empty diamond' },
  'diamond-filled': { svg: '<path d="M30 10 L50 30 L30 50 L10 30 Z" fill="currentColor"/>', label: 'filled diamond' },
  'triangle-up': { svg: '<path d="M30 12 L50 48 L10 48 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing up' },
  'triangle-up-filled': { svg: '<path d="M30 12 L50 48 L10 48 Z" fill="currentColor" stroke-linejoin="round"/>', label: 'filled triangle pointing up' },
  'triangle-up-dot': {
    svg: '<path d="M30 12 L50 48 L10 48 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="38" r="4" fill="currentColor"/>',
    label: 'triangle pointing up with dot',
  },
  'triangle-right': { svg: '<path d="M12 10 L48 30 L12 50 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing right' },
  'triangle-down': { svg: '<path d="M10 12 L50 12 L30 48 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing down' },
  'triangle-left': { svg: '<path d="M48 10 L12 30 L48 50 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing left' },
  star: { svg: '<path d="M30 8 L37 24 L54 24 L41 35 L46 52 L30 42 L14 52 L19 35 L6 24 L23 24 Z" fill="currentColor"/>', label: 'filled star' },
  'star-outline': {
    svg: '<path d="M30 8 L37 24 L54 24 L41 35 L46 52 L30 42 L14 52 L19 35 L6 24 L23 24 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
    label: 'outline star',
  },
  cross: { svg: '<path d="M22 10 H38 V22 H50 V38 H38 V50 H22 V38 H10 V22 H22 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'cross' },
};

export function Shape({
  name,
  size = 60,
  className = '',
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const shape = SHAPES[name];
  if (!shape) {
    return (
      <span
        role="img"
        aria-label="unknown figure"
        className={`inline-flex items-center justify-center rounded border border-dashed border-muted text-xs text-muted ${className}`}
        style={{ width: size, height: size }}
      >
        ?
      </span>
    );
  }
  return (
    <svg
      role="img"
      aria-label={shape.label}
      width={size}
      height={size}
      viewBox="0 0 60 60"
      className={className}
      dangerouslySetInnerHTML={{ __html: shape.svg }}
    />
  );
}

export function ShapeSequence({ cells }: { cells: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3" role="group" aria-label="Figure sequence">
      {cells.map((cell, i) => (
        <div key={i} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden="true" className="text-muted">→</span>}
          {cell === '?' ? (
            <span
              aria-label="unknown figure"
              className="flex h-[60px] w-[60px] items-center justify-center rounded-lg border-2 border-dashed border-coral text-xl font-bold text-coral"
            >
              ?
            </span>
          ) : (
            <span className="rounded-lg border border-border bg-paper p-1 text-ink">
              <Shape name={cell} />
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function ShapeMatrix({ cells }: { cells: string[][] }) {
  return (
    <div className="inline-grid gap-2" role="group" aria-label="Figure matrix" style={{ gridTemplateColumns: `repeat(${cells[0].length}, minmax(0, 1fr))` }}>
      {cells.flatMap((row, r) =>
        row.map((cell, c) => (
          <div key={`${r}-${c}`} className="flex items-center justify-center">
            {cell === '?' ? (
              <span
                aria-label="unknown figure"
                className="flex h-[60px] w-[60px] items-center justify-center rounded-lg border-2 border-dashed border-coral text-xl font-bold text-coral"
              >
                ?
              </span>
            ) : (
              <span className="rounded-lg border border-border bg-paper p-1 text-ink">
                <Shape name={cell} />
              </span>
            )}
          </div>
        )),
      )}
    </div>
  );
}
