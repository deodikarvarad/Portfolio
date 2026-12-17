/*
 * Lightweight, illustrative UI sketches used when a project has no screenshot.
 * They are decorative (aria-hidden) and deliberately abstract so they don't
 * pretend to be real product screens.
 */

function Bar({ className = "", style }) {
  return <span className={`block h-1.5 rounded-full bg-fg/10 ${className}`} style={style} />;
}

function Dashboard() {
  return (
    <div className="flex h-full gap-3">
      <div className="hidden w-1/5 flex-col gap-2 rounded-lg border border-line bg-surface p-2.5 sm:flex">
        <span className="mb-1 h-3 w-3 rounded bg-accent/80" />
        {[70, 85, 60, 75, 55].map((w, i) => (
          <Bar key={i} className={i === 1 ? 'bg-accent/50' : ''} style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {['Doctors', 'Appointments', 'Pending'].map((label, i) => (
            <div key={label} className="rounded-lg border border-line bg-surface p-2.5">
              <span className="block font-mono text-[9px] uppercase tracking-wider text-subtle">{label}</span>
              <span className={`mt-1.5 block h-2.5 w-2/3 rounded ${i === 0 ? 'bg-accent/70' : 'bg-fg/15'}`} />
            </div>
          ))}
        </div>
        <div className="flex-1 space-y-2 rounded-lg border border-line bg-surface p-3">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex items-center gap-3">
              <span className="h-5 w-5 shrink-0 rounded-full bg-fg/10" />
              <Bar className="w-1/3" />
              <Bar className="ml-auto w-1/6" />
              <span
                className={`h-4 w-12 rounded-full ${row % 2 ? 'bg-fg/10' : 'bg-accent/25'}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Standings() {
  const rows = [9, 8, 7, 6, 5];
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex gap-2">
        {['Table', 'Fixtures', 'Players'].map((tab, i) => (
          <span
            key={tab}
            className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider ${
              i === 0 ? 'bg-accent text-accent-fg' : 'border border-line text-subtle'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="flex-1 rounded-lg border border-line bg-surface p-3">
        {rows.map((pts, i) => (
          <div key={i} className="flex items-center gap-3 border-b border-line/60 py-1.5 last:border-0">
            <span className="w-3 font-mono text-[10px] text-subtle">{i + 1}</span>
            <span className="h-3.5 w-3.5 rounded-full bg-fg/15" />
            <Bar className="w-1/3" />
            <div className="ml-auto flex gap-1">
              {[0, 1, 2].map((d) => (
                <span key={d} className={`h-2 w-2 rounded-sm ${(i + d) % 3 ? 'bg-accent/60' : 'bg-fg/15'}`} />
              ))}
            </div>
            <span className="w-5 text-right font-mono text-[10px] text-muted">{pts * 3}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Articles() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
        <span className="h-2 w-2 rounded-full border border-subtle" />
        <Bar className="w-1/3" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-1.5 rounded-lg border border-line bg-surface p-2">
            <span className={`h-10 rounded-md ${i === 0 ? 'bg-accent/30' : 'bg-fg/10'}`} />
            <Bar className="w-11/12" />
            <Bar className="w-2/3" />
            <span className="mt-auto h-1.5 w-1/3 rounded-full bg-accent/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

const variants = { dashboard: Dashboard, standings: Standings, articles: Articles };

export default function ProjectPreview({ variant, image, title }) {
  if (image) {
    return (
      <img
        src={image}
        alt={`Screenshot of ${title}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }

  const Sketch = variants[variant] ?? Dashboard;
  return (
    <div className="h-full p-5 transition-transform duration-500 group-hover:scale-[1.02] sm:p-6" aria-hidden="true">
      <Sketch />
    </div>
  );
}
