export default function Section({ id, title, eyebrow, children, className = '' }) {
  return (
    <section id={id} className={`py-20 md:py-28 reveal ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        {(eyebrow || title) && (
          <header className="mb-10">
            {eyebrow && (
              <p className="uppercase tracking-widest text-xs font-semibold text-black/50 mb-2">{eyebrow}</p>
            )}
            {title && (
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#1d1d1f]">{title}</h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
