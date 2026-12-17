import { ArrowUpRight } from 'lucide-react';
import Container from '../components/Container.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { experience } from '../data/portfolioData.js';

export default function Experience() {
  return (
    <Container id="experience" aria-labelledby="experience-title">
      <SectionHeading
        id="experience-title"
        index="03"
        eyebrow="Experience"
        title="Building healthcare products in production."
        description="From intern to full-time engineer on the same frontend team — owning features end to end across portals used by healthcare teams."
      />

      <Reveal className="panel mt-14 overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent font-semibold text-accent-fg">M</span>
            <div>
              <h3 className="text-lg font-medium text-fg">{experience.company}</h3>
              <p className="text-sm text-subtle">{experience.location}</p>
            </div>
          </div>
          <span className="chip">Healthcare technology</span>
        </header>

        <ol className="relative px-6 py-8 sm:px-8">
          {experience.roles.map((role, i) => (
            <li key={role.title} className="relative grid gap-4 pb-10 pl-8 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0">
              {/* timeline rail */}
              <span
                className={`absolute left-[5px] top-2 w-px bg-line md:left-[calc(12rem+1.25rem-0.5px)] ${
                  i === experience.roles.length - 1 ? 'h-0' : 'h-full'
                }`}
                aria-hidden="true"
              />
              <span
                className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 md:left-[calc(12rem+1.25rem-5.5px)] ${
                  role.current ? 'border-accent bg-accent' : 'border-line bg-surface'
                }`}
                aria-hidden="true"
              />

              <div className="md:pt-0.5">
                <p className="font-mono text-xs text-subtle">{role.period}</p>
                {role.current ? (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                    Current role
                  </span>
                ) : null}
              </div>

              <div className="md:pl-6">
                <h4 className="text-lg font-medium text-fg">{role.title}</h4>
                <ul className="mt-4 space-y-2.5">
                  {role.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <ArrowUpRight size={15} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {role.stack.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {role.stack.map((tech) => (
                      <li key={tech} className="chip font-mono text-xs">
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Container>
  );
}
