import React from 'react';

export const Badge = ({
  children,
  variant = 'demo',
  size = 'sm',
  className = ''
}) => {
  const sizeStyles = {
    xs: 'px-2 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-xs font-semibold'
  };

  const variants = {
    demo: 'bg-amber-500/10 text-amber-900 border border-amber-500/30',
    available: 'bg-emerald-50 text-emerald-900 border border-emerald-300 font-medium',
    reserved: 'bg-amber-50 text-amber-900 border border-amber-300 font-medium',
    sold: 'bg-charcoal-100 text-charcoal-700 border border-charcoal-300 font-medium',
    gold: 'bg-gold-500/15 text-gold-900 border border-gold-500/40',
    neutral: 'bg-cream-200 text-charcoal-700 border border-cream-300',
    dark: 'bg-emerald-950 text-gold-300 border border-emerald-800'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide uppercase ${sizeStyles[size]} ${variants[variant] || variants.neutral} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70"></span>
      {children}
    </span>
  );
};
