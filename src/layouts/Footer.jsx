import SocialLinks from '../components/SocialLinks.jsx';
import { navLinks, siteConfig } from '../constants/site.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-10 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <p className="text-lg font-medium text-fg">{siteConfig.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-subtle">
            {siteConfig.role} · {siteConfig.roleDetail}
            <br />
            {siteConfig.location}
          </p>
          <SocialLinks className="mt-5" />
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm sm:grid-cols-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className="text-muted transition-colors hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:justify-between">
        <p>© {year} {siteConfig.name}. All rights reserved.</p>
        <p>Built with React, Vite &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}
