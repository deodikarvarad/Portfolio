import { Check, Copy, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import ContactForm from '../components/ContactForm.jsx';
import Container from '../components/Container.jsx';
import { GithubIcon, LinkedinIcon } from '../components/Icons.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { siteConfig } from '../constants/site.js';

const channels = [
  { label: 'LinkedIn', value: 'in/varaddeodikar23', href: siteConfig.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', value: 'deodikarvarad', href: siteConfig.github, Icon: GithubIcon },
];

function EmailCard() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the mailto link still works */
    }
  };

  return (
    <div className="panel flex items-center gap-4 p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent text-accent-fg">
        <Mail size={18} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="eyebrow text-[10px]">Email</p>
        <a href={`mailto:${siteConfig.email}`} className="link-underline mt-1 block truncate text-[15px] text-fg">
          {siteConfig.email}
        </a>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Email address copied' : 'Copy email address'}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/30 hover:text-fg"
      >
        {copied ? <Check size={15} className="text-accent" aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  );
}

export default function Contact() {
  return (
    <Container id="contact" aria-labelledby="contact-title">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            index="06"
            eyebrow="Contact"
            title={
              <>
                Let’s build something <span className="font-serif text-[1.15em] font-normal italic">great</span> together.
              </>
            }
            description="I’m open to Frontend and React.js Developer opportunities. Send a message here or reach me directly. I’ll get back to you soon."
          />

          <Reveal delay={100} className="mt-10 space-y-3">
            <EmailCard />
            <div className="grid gap-3 sm:grid-cols-2">
              {channels.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label}: ${value} (opens in a new tab)`}
                  className="panel group flex items-center gap-3 p-4 transition-colors hover:border-fg/20"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition-colors group-hover:text-fg">
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-fg">{label}</span>
                    <span className="block truncate text-xs text-subtle">{value}</span>
                  </span>
                </a>
              ))}
            </div>
            <p className="flex items-center gap-2 pt-3 text-sm text-subtle">
              <MapPin size={14} aria-hidden="true" />
              {siteConfig.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </Container>
  );
}
