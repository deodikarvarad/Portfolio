import { useRef, useState } from 'react';
import portrait from '../assets/varad-portrait.jpg';

/*
 * A small, interactive "editor" used as the hero visual. Each file is a list of
 * lines; each line is a list of [tokenType, text] pairs.
 */
const T = {
  k: 'text-code-key',
  s: 'text-code-str',
  n: 'text-code-num',
  f: 'text-code-fn',
  c: 'text-code-comment italic',
  p: 'text-muted',
  t: 'text-fg',
};

const files = [
  {
    name: 'profile.js',
    lines: [
      [['c', '// Hi there 👋']],
      [['k', 'const '], ['t', 'developer'], ['p', ' = {']],
      [['t', '  name'], ['p', ': '], ['s', "'Varad Prasad Deodikar'"], ['p', ',']],
      [['t', '  role'], ['p', ': '], ['s', "'Frontend Developer'"], ['p', ',']],
      [['t', '  experience'], ['p', ': '], ['s', "'2+ years'"], ['p', ',']],
      [['t', '  location'], ['p', ': '], ['s', "'Pune, India'"], ['p', ',']],
      [['t', '  apisIntegrated'], ['p', ': '], ['n', '20'], ['p', ',']],
      [['t', '  openToWork'], ['p', ': '], ['k', 'true'], ['p', ',']],
      [['p', '};']],
    ],
  },
  {
    name: 'stack.js',
    lines: [
      [['k', 'export const '], ['t', 'stack'], ['p', ' = {']],
      [['t', '  ui'], ['p', ': ['], ['s', "'React.js'"], ['p', ', '], ['s', "'Next.js'"], ['p', '],']],
      [['t', '  state'], ['p', ': ['], ['s', "'Redux Toolkit'"], ['p', ', '], ['s', "'Context'"], ['p', '],']],
      [['t', '  styles'], ['p', ': ['], ['s', "'Tailwind CSS'"], ['p', '],']],
      [['t', '  server'], ['p', ': ['], ['s', "'Node.js'"], ['p', ', '], ['s', "'Express'"], ['p', '],']],
      [['t', '  data'], ['p', ': ['], ['s', "'MongoDB'"], ['p', ', '], ['s', "'MySQL'"], ['p', '],']],
      [['p', '};']],
    ],
  },
  {
    name: 'now.js',
    lines: [
      [['c', '// What I’m working on'], ['p', '']],
      [['k', 'async function '], ['f', 'today'], ['p', '() {']],
      [['k', '  await '], ['f', 'ship'], ['p', '('], ['s', "'healthcare portals'"], ['p', ');']],
      [['k', '  await '], ['f', 'integrate'], ['p', '('], ['s', "'REST APIs'"], ['p', ');']],
      [['k', '  await '], ['f', 'refactor'], ['p', '('], ['s', "'reusable UI'"], ['p', ');']],
      [['k', '  return '], ['s', "'faster, cleaner UX'"], ['p', ';']],
      [['p', '}']],
    ],
  },
];

export default function CodeWindow() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const file = files[active];

  const onKeyDown = (event) => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!dir) return;
    event.preventDefault();
    const next = (active + dir + files.length) % files.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/20">
        {/* Title bar + tabs */}
        <div className="flex items-center gap-4 border-b border-line bg-surface-2/50 px-4">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </div>
          <div role="tablist" aria-label="Code files" className="flex overflow-x-auto" onKeyDown={onKeyDown}>
            {files.map((f, i) => (
              <button
                key={f.name}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                type="button"
                id={`code-tab-${i}`}
                aria-selected={i === active}
                aria-controls="code-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative whitespace-nowrap px-3 py-3 font-mono text-xs transition-colors ${
                  i === active ? 'text-fg' : 'text-subtle hover:text-muted'
                }`}
              >
                {f.name}
                {i === active ? <span className="absolute inset-x-2 -bottom-px h-px bg-accent" aria-hidden="true" /> : null}
              </button>
            ))}
          </div>
        </div>

        {/* Code */}
        <div
          id="code-panel"
          role="tabpanel"
          aria-labelledby={`code-tab-${active}`}
          className="min-h-[17rem] overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]"
        >
          <pre key={file.name} className="animate-fade-up">
            <code>
              {file.lines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="mr-5 inline-block w-4 select-none text-right text-subtle/50" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    {line.map(([type, text], j) => (
                      <span key={j} className={T[type]}>
                        {text}
                      </span>
                    ))}
                    {i === file.lines.length - 1 ? (
                      <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-[3px] animate-blink bg-accent" aria-hidden="true" />
                    ) : null}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-subtle">
          <span>main</span>
          <span>JavaScript · UTF-8</span>
        </div>
      </div>

      {/* Floating profile card */}
      <div className="absolute -bottom-8 -left-4 flex items-center gap-3 rounded-2xl border border-line bg-surface/95 p-2.5 pr-5 shadow-xl shadow-black/20 backdrop-blur sm:-left-10">
        <img
          src={portrait}
          alt="Portrait of Varad Prasad Deodikar"
          width="48"
          height="64"
          fetchPriority="high"
          className="h-14 w-12 rounded-xl object-cover object-top"
        />
        <div>
          <p className="text-sm font-medium text-fg">Varad Deodikar</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Open to opportunities
          </p>
        </div>
      </div>
    </div>
  );
}
