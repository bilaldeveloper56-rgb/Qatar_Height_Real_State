import React from 'react';

export const SectionHeading = ({
  badge,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = ''
}) => {
  const alignClass = {
    center: 'text-center items-center',
    left: 'text-left items-start',
    right: 'text-right items-end'
  }[align];

  return (
    <div className={`flex flex-col ${alignClass} mb-12 sm:mb-16 ${className}`}>
      {badge && (
        <span
          className={`inline-block text-xs font-semibold tracking-widest uppercase mb-3 px-3 py-1 rounded-full ${
            dark
              ? 'bg-gold-500/10 text-gold-300 border border-gold-500/20'
              : 'bg-emerald-900/5 text-emerald-800 border border-emerald-900/10'
          }`}
        >
          {badge}
        </span>
      )}

      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight ${
          dark ? 'text-cream-100' : 'text-emerald-950'
        }`}
      >
        {title}
      </h2>

      <div
        className={`h-0.5 w-16 my-4 ${
          dark
            ? 'bg-gradient-to-r from-transparent via-gold-500 to-transparent'
            : 'bg-gradient-to-r from-transparent via-gold-600 to-transparent'
        }`}
      />

      {subtitle && (
        <p
          className={`text-sm sm:text-base max-w-2xl font-normal leading-relaxed ${
            dark ? 'text-cream-300/80' : 'text-charcoal-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
