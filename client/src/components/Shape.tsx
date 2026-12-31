/** Original geometric shapes for figure-sequence questions, plus letter cells for Latin squares. */

const SHAPES: Record<string, { svg: string; label: string }> = {
  circle: { svg: '<circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'empty circle' },
  'circle-filled': { svg: '<circle cx="30" cy="30" r="18" fill="currentColor"/>', label: 'filled circle' },
  'circle-dot': { svg: '<circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="30" r="5" fill="currentColor"/>', label: 'circle with centre dot' },
  square: { svg: '<rect x="14" y="14" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'empty square' },
  'square-filled': { svg: '<rect x="14" y="14" width="32" height="32" fill="currentColor"/>', label: 'filled square' },
  'square-dot': { svg: '<rect x="14" y="14" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="30" r="5" fill="currentColor"/>', label: 'square with centre dot' },
  'square-left': { svg: '<rect x="6" y="18" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'square on the left' },
  'square-right': { svg: '<rect x="30" y="18" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'square on the right' },
  'triangle-up': { svg: '<path d="M30 12 L50 48 L10 48 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing up' },
  'triangle-up-filled': { svg: '<path d="M30 12 L50 48 L10 48 Z" fill="currentColor" stroke-linejoin="round"/>', label: 'filled triangle pointing up' },
  'triangle-up-dot': { svg: '<path d="M30 12 L50 48 L10 48 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="38" r="4" fill="currentColor"/>', label: 'triangle pointing up with dot' },
  'triangle-right': { svg: '<path d="M12 10 L48 30 L12 50 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing right' },
  'triangle-down': { svg: '<path d="M10 12 L50 12 L30 48 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing down' },
  'triangle-left': { svg: '<path d="M48 10 L12 30 L48 50 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>', label: 'triangle pointing left' },
  diamond: { svg: '<path d="M30 10 L50 30 L30 50 L10 30 Z" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'empty diamond' },
  'diamond-filled': { svg: '<path d="M30 10 L50 30 L30 50 L10 30 Z" fill="currentColor"/>', label: 'filled diamond' },
  'circles-x2': { svg: '<circle cx="18" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="42" cy="30" r="11" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'two circles' },
  'squares-x2': { svg: '<rect x="8" y="20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3"/><rect x="32" y="20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3"/>', label: 'two squares' },
};

export function Shape({ name, size = 56, className = '' }: { name: string; size?: number; className?: string }) {
  const shape = SHAPES[name];
  if (!shape) return null;
  return (
    <svg role="img" aria-label={shape.label} width={size} height={size} viewBox="0 0 60 60" className={className} dangerouslySetInnerHTML={{ __html: shape.svg }} />
  );
}

function CellView({ cell, size = 56 }: { cell: string; size?: number }) {
  if (cell === '?') {
    return (
      <span aria-label="unknown figure" className="flex items-center justify-center rounded-control border-2 border-dashed border-coral font-mono text-xl font-bold text-coral" style={{ width: size, height: size }}>
        ?
      </span>
    );
  }
  if (SHAPES[cell]) {
    return (
      <span className="flex items-center justify-center rounded-control border border-line bg-paper p-1 text-ink" style={{ width: size, height: size }}>
        <Shape name={cell} size={size - 12} />
      </span>
    );
  }
  return (
    <span className="flex items-center justify-center rounded-control border border-line bg-paper font-mono text-xl font-bold text-ink" style={{ width: size, height: size }}>
      {cell}
    </span>
  );
}

export function ShapeSequence({ cells }: { cells: string[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Figure sequence">
      {cells.map((cell, i) => (
        <div key={i} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-ink-soft">→</span>}
          <CellView cell={cell} />
        </div>
      ))}
    </div>
  );
}

export function ShapeMatrix({ cells }: { cells: string[][] }) {
  return (
    <div className="inline-grid gap-1.5" role="group" aria-label="Figure matrix" style={{ gridTemplateColumns: `repeat(${cells[0].length}, minmax(0, 1fr))` }}>
      {cells.flatMap((row, r) =>
        row.map((cell, c) => <div key={`${r}-${c}`} className="flex justify-center"><CellView cell={cell} /></div>),
      )}
    </div>
  );
}
