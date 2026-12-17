import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react';
import Button from '../components/Button.jsx';
import CodeWindow from '../components/CodeWindow.jsx';
import SocialLinks from '../components/SocialLinks.jsx';
import { siteConfig } from '../constants/site.js';
import { hero, stats } from '../data/portfolioData.js';

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-glow" aria-hidden="true" />

      <div className="shell grid min-h-[100svh] items-center gap-16 pb-20 pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pt-28">
        <div>
          <p className="flex animate-fade-up flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              {siteConfig.role} · {siteConfig.roleDetail}
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" />
              {siteConfig.location}
            </span>
          </p>

          <h1
            id="hero-title"
            className="mt-7 animate-fade-up text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg [animation-delay:80ms] sm:text-6xl lg:text-7xl"
          >
            {siteConfig.name}
          </h1>

          <p className="mt-5 max-w-xl animate-fade-up text-balance text-2xl leading-snug tracking-tight text-muted [animation-delay:160ms] sm:text-[1.75rem]">
            {hero.headline.lead}{' '}
            <span className="font-serif text-[1.2em] italic text-fg">{hero.headline.accent}</span> {hero.headline.tail}
          </p>

          <p className="mt-6 max-w-lg animate-fade-up text-pretty text-base leading-relaxed text-muted [animation-delay:240ms]">
            {hero.intro}
          </p>

          <div className="mt-9 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:320ms]">
            <Button href="#projects">
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
            <Button href={siteConfig.resumeUrl} download={siteConfig.resumeFileName} variant="ghost" className="px-1 sm:px-3">
              <Download size={16} aria-hidden="true" />
              Download Resume
            </Button>
          </div>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-6 [animation-delay:400ms]">
            <SocialLinks include={['GitHub', 'LinkedIn']} />
            <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
            <dl className="flex gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-fg">{stat.value}</dd>
                  <dd className="mt-0.5 max-w-[7rem] text-xs leading-snug text-subtle" aria-hidden="true">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md animate-fade-up pl-4 [animation-delay:300ms] sm:pl-8 lg:max-w-none lg:pl-0">
          <CodeWindow />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full p-2 text-subtle transition-colors hover:text-fg lg:block"
      >
        <ArrowDown size={18} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
