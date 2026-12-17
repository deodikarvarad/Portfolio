/** A full-width page section with the standard content width and vertical rhythm. */
export default function Container({ id, className = '', children, ...props }) {
  return (
    <section id={id} className={`shell py-24 sm:py-28 ${className}`} {...props}>
      {children}
    </section>
  );
}
