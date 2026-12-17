const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-60';

const variants = {
  primary: 'bg-accent text-accent-fg hover:brightness-110 active:scale-[0.98]',
  secondary: 'border border-line bg-surface text-fg hover:border-fg/30 hover:bg-surface-2 active:scale-[0.98]',
  ghost: 'text-muted hover:text-fg',
};

/**
 * Renders an <a> when `href` is given, otherwise a <button>.
 */
export default function Button({ href, variant = 'primary', className = '', children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
