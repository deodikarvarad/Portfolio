import { GraduationCap } from 'lucide-react';
import Container from '../components/Container.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { education } from '../data/portfolioData.js';

export default function Education() {
  return (
    <Container id="education" aria-labelledby="education-title" className="!py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
        <SectionHeading id="education-title" index="05" eyebrow="Education" title="Academic foundation." />

        <div className="space-y-4">
          {education.map((item) => (
            <Reveal
              key={item.degree}
              className="panel flex flex-col gap-5 p-6 transition-colors hover:border-fg/20 sm:flex-row sm:items-center sm:p-7"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                <GraduationCap size={22} aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="text-[17px] font-medium text-fg">{item.degree}</h3>
                <p className="mt-1 text-sm text-muted">
                  {item.institution} · {item.detail}
                </p>
              </div>
              <p className="font-mono text-xs text-subtle">{item.period}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Container>
  );
}
