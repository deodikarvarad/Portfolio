import { ArrowUpRight, Lock } from 'lucide-react';
import Container from '../components/Container.jsx';
import { GithubIcon } from '../components/Icons.jsx';
import ProjectPreview from '../components/ProjectPreview.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/portfolioData.js';

function ProjectLinks({ project }) {
  const { github, live } = project.links;
  if (!github && !live) {
    return project.note ? (
      <p className="flex items-center gap-2 text-[13px] text-subtle">
        <Lock size={13} aria-hidden="true" />
        {project.note}
      </p>
    ) : null;
  }
  const linkClass =
    'inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[13px] font-medium text-fg transition-colors hover:border-fg/30 hover:bg-surface-2';
  return (
    <div className="flex flex-wrap gap-2">
      {live ? (
        <a href={live} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${project.title} live demo (opens in a new tab)`}>
          Live demo <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ) : null}
      {github ? (
        <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${project.title} source code on GitHub (opens in a new tab)`}>
          <GithubIcon size={14} /> Source
        </a>
      ) : null}
    </div>
  );
}

function ProjectCard({ project, index, featured }) {
  return (
    <Reveal
      as="article"
      delay={index * 80}
      aria-labelledby={`project-${project.id}`}
      className={`group panel flex flex-col overflow-hidden transition-colors duration-300 hover:border-fg/20 ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_1fr]' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden border-b border-line bg-surface-2/60 ${
          featured ? 'aspect-[16/10] lg:order-2 lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 lg:border-l' : 'aspect-[16/8]'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <ProjectPreview variant={project.preview} image={project.image} title={project.title} />
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${featured ? 'lg:p-10' : ''}`}>
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">{project.category}</p>
          <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3
          id={`project-${project.id}`}
          className={`mt-4 font-semibold tracking-tight text-fg ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}
        >
          {project.title}
        </h3>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{project.description}</p>

        {featured ? (
          <ul className="mt-6 grid gap-2 text-sm text-fg sm:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[11.5px] text-muted">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <Container id="projects" aria-labelledby="projects-title">
      <SectionHeading
        id="projects-title"
        index="04"
        eyebrow="Projects"
        title="Selected work."
        description="Products I’ve built professionally and on my own — from healthcare operations portals to a full-stack football app."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} featured={i === 0} />
        ))}
      </div>
    </Container>
  );
}
