import React from 'react';
import { LucideIcon } from 'lucide-react';

interface DashboardCardProps {
  id: string;
  title: string;
  value: number | string;
  icon: LucideIcon;
  subtitle?: string;
  deltaText?: string;
  deltaType?: 'positive' | 'neutral' | 'pending';
  colorClass?: string;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  id,
  title,
  value,
  icon: Icon,
  subtitle,
  deltaText,
  deltaType = 'neutral',
  colorClass = 'text-blue-600 bg-blue-50 border-blue-100',
}) => {
  const getDeltaStyle = () => {
    switch (deltaType) {
      case 'positive':
        return 'text-emerald-600 font-medium';
      case 'pending':
        return 'text-amber-600 font-medium italic underline';
      default:
        return 'text-slate-400 font-medium uppercase';
    }
  };

  return (
    <div
      id={id}
      className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            {title}
          </div>
          <div className="text-3xl font-bold text-slate-900">{value}</div>
          {deltaText && (
            <div className={`mt-2 text-xs ${getDeltaStyle()}`}>
              {deltaText}
            </div>
          )}
          {subtitle && !deltaText && (
            <div className="mt-2 text-xs text-slate-500">{subtitle}</div>
          )}
        </div>
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center border ${colorClass} shrink-0`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
