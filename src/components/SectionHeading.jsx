import Reveal from './Reveal.jsx';

/**
 * Numbered section header: `01 / About` eyebrow, a title, and optional intro.
 * `id` is used to label the parent section for assistive tech.
 */
export default function SectionHeading({ index, eyebrow, title, description, id, className = '' }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="eyebrow flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-5 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-pretty text-base leading-relaxed text-muted">{description}</p> : null}
    </Reveal>
  );
}
