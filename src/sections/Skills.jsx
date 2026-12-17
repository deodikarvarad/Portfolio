import Container from '../components/Container.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { skillGroups } from '../data/portfolioData.js';

export default function Skills() {
  return (
    <Container id="skills" aria-labelledby="skills-title">
      <SectionHeading
        id="skills-title"
        index="02"
        eyebrow="Skills"
        title="A frontend-first toolkit, backed by full-stack fundamentals."
        description="The technologies I use day to day, plus the backend and tooling knowledge that helps me ship complete features."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ title, icon: Icon, skills, featured, wide }, i) => (
          <Reveal
            key={title}
            delay={i * 60}
            className={`group panel relative overflow-hidden p-6 transition-colors duration-300 hover:border-fg/20 ${
              featured ? 'sm:col-span-2 lg:col-span-1 lg:row-span-3' : ''
            } ${wide ? 'sm:col-span-2' : ''}`}
          >
            {featured ? (
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
                aria-hidden="true"
              />
            ) : null}
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface-2 text-muted transition-colors group-hover:text-accent">
                <Icon size={17} aria-hidden="true" />
              </span>
              <h3 className="text-[15px] font-medium text-fg">{title}</h3>
              <span className="ml-auto font-mono text-xs text-subtle">{String(skills.length).padStart(2, '0')}</span>
            </div>

            <ul className={`mt-6 flex flex-wrap gap-2 ${featured ? 'lg:mt-8 lg:flex-col lg:gap-0' : ''}`}>
              {skills.map((skill) => (
                <li
                  key={skill}
                  className={
                    featured
                      ? 'chip lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:bg-transparent lg:px-0 lg:py-3 lg:text-base lg:text-fg lg:last:border-0'
                      : 'chip hover:border-fg/20 hover:text-fg'
                  }
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Container>
  );
}
