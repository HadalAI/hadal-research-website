'use client';

type Row = { label: string; value: number; tone?: 'us' | 'base' };

/**
 * Minimal horizontal bar chart. No gridlines, no boxes — a single ink rule per value and the
 * number set in the margin.
 */
export default function BarChart({
  heading,
  note,
  rows,
  max = 100,
  unit = '%',
}: {
  heading: string;
  note?: string;
  rows: Row[];
  max?: number;
  unit?: string;
}) {
  return (
    <figure className="chart">
      <figcaption className="chart-head">
        <span>{heading}</span>
        <span className="chart-scale">
          0–{max}
          {unit}
        </span>
      </figcaption>
      <div className="chart-rows">
        {rows.map((r) => (
          <div key={r.label} className="chart-row">
            <span className={`chart-label${r.tone === 'us' ? ' us' : ''}`}>{r.label}</span>
            <span className="chart-rail">
              <span
                className={`chart-bar${r.tone === 'us' ? ' us' : ''}`}
                style={{ ['--bar' as string]: `${Math.max(0, Math.min(100, (r.value / max) * 100))}%` }}
              />
            </span>
            <span className={`chart-value${r.tone === 'us' ? ' us' : ''}`}>
              {r.value.toFixed(1)}
              {unit}
            </span>
          </div>
        ))}
      </div>
      {note ? <p className="chart-note">{note}</p> : null}
    </figure>
  );
}
