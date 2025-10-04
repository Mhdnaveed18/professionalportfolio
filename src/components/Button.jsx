export default function Button({ href = '#', children, variant = 'primary', className = '', onClick }) {
  const base = 'inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    primary: 'bg-[#0071e3] text-white hover:shadow-[0_10px_30px_rgba(0,113,227,0.35)] focus:ring-[#0071e3] shadow-[0_6px_18px_rgba(0,113,227,0.25)]',
    ghost: 'bg-transparent text-[#1d1d1f] hover:bg-white/70 border border-black/5',
  };
  const cls = `${base} ${variants[variant] || variants.primary} ${className}`;
  const content = <span className="text-sm md:text-base">{children}</span>;
  if (onClick) {
    return (
      <button onClick={onClick} className={cls}>
        {content}
      </button>
    );
  }
  return (
    <a href={href} className={cls}>
      {content}
    </a>
  );
}
