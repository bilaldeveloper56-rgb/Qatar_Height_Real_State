import React from 'react';
import { Link } from 'react-router-dom';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 tracking-wide rounded-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer';

  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5 font-semibold',
  };

  const variants = {
    primary: 'bg-emerald-900 hover:bg-emerald-800 text-cream-100 border border-emerald-800 focus:ring-emerald-700 shadow-sm hover:shadow-luxury',
    gold: 'bg-gold-600 hover:bg-gold-500 text-emerald-950 font-semibold border border-gold-500/80 focus:ring-gold-500 shadow-sm hover:shadow-gold-glow',
    outline: 'bg-transparent hover:bg-emerald-900/5 text-emerald-900 border border-emerald-900/30 hover:border-emerald-900 focus:ring-emerald-900',
    outlineGold: 'bg-transparent hover:bg-gold-500/10 text-gold-400 border border-gold-500/40 hover:border-gold-400 focus:ring-gold-400',
    secondary: 'bg-white hover:bg-cream-100 text-charcoal-800 border border-cream-400/80 focus:ring-charcoal-400 shadow-sm',
    ghost: 'bg-transparent hover:bg-emerald-900/5 text-emerald-900 focus:ring-emerald-900',
    danger: 'bg-red-700 hover:bg-red-800 text-white border border-red-800 focus:ring-red-600'
  };

  const combinedClass = `${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClass} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClass} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
      {...props}
    >
      {content}
    </button>
  );
};
