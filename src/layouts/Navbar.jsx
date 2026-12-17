import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { navLinks, siteConfig } from '../constants/site.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar({ isDark, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on Escape or when resizing up to desktop.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    const onResize = () => window.innerWidth >= 768 && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || isOpen ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-fg"
      >
        Skip to content
      </a>

      <nav className="shell flex h-16 items-center justify-between gap-6" aria-label="Primary">
        <a href="#home" onClick={close} className="group flex items-center gap-2.5 rounded-full" aria-label={`${siteConfig.name} — home`}>
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-surface font-mono text-xs font-medium text-fg transition-colors group-hover:border-accent group-hover:text-accent">
            {siteConfig.initials}
          </span>
          <span className="hidden text-sm font-medium text-fg sm:block">{siteConfig.shortName}</span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-line bg-surface/60 p-1 backdrop-blur md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-200 ${
                    isActive ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <a
            href={siteConfig.resumeUrl}
            download={siteConfig.resumeFileName}
            className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-bg transition-opacity hover:opacity-85 sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-fg md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,opacity] duration-300 md:hidden ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <ul className="shell flex flex-col pb-6 pt-2">
            {navLinks.map((link, i) => (
              <li key={link.id} className="border-b border-line last:border-0">
                <a
                  href={`#${link.id}`}
                  onClick={close}
                  tabIndex={isOpen ? 0 : -1}
                  className={`flex items-center justify-between py-4 text-lg ${active === link.id ? 'text-fg' : 'text-muted'}`}
                >
                  {link.label}
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={siteConfig.resumeUrl}
                download={siteConfig.resumeFileName}
                onClick={close}
                tabIndex={isOpen ? 0 : -1}
                className="flex items-center justify-center gap-2 rounded-full bg-fg py-3 text-sm font-medium text-bg"
              >
                <Download size={15} aria-hidden="true" />
                Download Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
