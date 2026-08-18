import React from 'react';
import { Badge } from '../common/Badge';

export const StatCard = ({
  title,
  value,
  icon: Icon,
  subtitle = 'Demo Record',
  trend,
  color = 'gold'
}) => {
  const colorMap = {
    gold: 'bg-gold-500/10 text-gold-700 border-gold-500/30',
    emerald: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/30',
    amber: 'bg-amber-500/10 text-amber-800 border-amber-500/30',
    slate: 'bg-charcoal-500/10 text-charcoal-800 border-charcoal-500/30'
  };

  return (
    <div className="bg-white p-5 rounded-sm border border-cream-300 shadow-sm flex flex-col justify-between transition-all hover:shadow-luxury">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-1">
            {title}
          </span>
          <div className="text-2xl sm:text-3xl font-serif font-bold text-emerald-950">
            {value}
          </div>
        </div>
        <div className={`p-3 rounded-sm border ${colorMap[color] || colorMap.gold}`}>
          {Icon && <Icon className="w-5 h-5" />}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-cream-200 text-xs">
        <span className="text-charcoal-500">{subtitle}</span>
        <Badge variant="demo" size="xs">
          Demo Metric
        </Badge>
      </div>
    </div>
  );
};
