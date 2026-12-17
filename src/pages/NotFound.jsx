import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { updateDocumentMeta } from '../utils/seo.js';

export default function NotFound({ isDark, onToggleTheme }) {
  useEffect(() => {
    updateDocumentMeta({
      title: 'Page not found — Varad Prasad Deodikar',
      description: 'The page you were looking for does not exist.',
    });
    const robots = document.querySelector('meta[name="robots"]');
    const previous = robots?.getAttribute('content');
    robots?.setAttribute('content', 'noindex');
    return () => {
      if (robots && previous) robots.setAttribute('content', previous);
    };
  }, []);

  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="absolute right-5 top-5">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
      <div className="relative text-center">
        <p className="font-mono text-sm text-accent">Error 404</p>
        <h1 className="mt-4 text-6xl font-semibold tracking-tight text-fg sm:text-8xl">
          Lost in the <span className="font-serif font-normal italic">DOM</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-muted">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back to the portfolio.
        </p>
        <pre className="mx-auto mt-8 inline-block rounded-xl border border-line bg-surface px-5 py-3 text-left font-mono text-[13px] text-muted">
          <code>
            <span className="text-code-key">document</span>.<span className="text-code-fn">querySelector</span>(
            <span className="text-code-str">&apos;{typeof window !== 'undefined' ? window.location.pathname : '/'}&apos;</span>)
            <span className="text-subtle">{' // → null'}</span>
          </code>
        </pre>
        <div className="mt-10">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition hover:brightness-110"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
