import Container from '../components/Container.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import casualPhoto from '../assets/varad-casual.jpg';
import { about } from '../data/portfolioData.js';

export default function About() {
  return (
    <Container id="about" aria-labelledby="about-title">
      <SectionHeading
        id="about-title"
        index="01"
        eyebrow="About"
        title="Engineering interfaces that are fast, clear and built to scale."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <Reveal className="space-y-5 text-pretty text-[17px] leading-relaxed text-muted">
          {about.paragraphs.map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'text-fg' : ''}>
              {paragraph}
            </p>
          ))}

          <ul className="grid gap-4 pt-6 sm:grid-cols-3">
            {about.principles.map((item, i) => (
              <li key={item.title} className="border-t border-line pt-4">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <p className="mt-2 text-sm font-medium text-fg">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-subtle">{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} as="aside" className="space-y-6">
          <figure className="overflow-hidden rounded-2xl border border-line bg-surface-2">
            <img
              src={casualPhoto}
              alt="Varad Prasad Deodikar standing with arms crossed against a terracotta wall"
              width="476"
              height="548"
              loading="lazy"
              decoding="async"
              className="aspect-[4/4.2] w-full object-cover object-[50%_35%] grayscale-[15%] transition duration-500 hover:grayscale-0"
            />
          </figure>
          <dl className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {about.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-0.5 px-5 py-3.5">
                <dt className="eyebrow text-[10px]">{fact.label}</dt>
                <dd className="text-sm text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Container>
  );
}
