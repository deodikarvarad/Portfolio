import { Mail } from 'lucide-react';
import { siteConfig } from '../constants/site.js';
import { GithubIcon, LinkedinIcon } from './Icons.jsx';

const links = [
  { label: 'GitHub', href: siteConfig.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: siteConfig.linkedin, Icon: LinkedinIcon },
  { label: 'Email', href: `mailto:${siteConfig.email}`, Icon: Mail },
];

export default function SocialLinks({ className = '', include = ['GitHub', 'LinkedIn', 'Email'] }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links
        .filter((link) => include.includes(link.label))
        .map(({ label, href, Icon }) => {
          const external = href.startsWith('http');
          return (
            <li key={label}>
              <a
                href={href}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                title={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-fg/30 hover:text-fg"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            </li>
          );
        })}
    </ul>
  );
}
