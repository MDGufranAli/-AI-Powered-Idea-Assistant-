import { ReactNode } from 'react';

type StatTrendType = 'up' | 'down' | 'neutral';

interface StatChipProps {
  label: string;
  value: string | number;
  trend?: StatTrendType;
  trendValue?: string;
  icon?: ReactNode;
}

const StatChip = ({ label, value, trend, trendValue, icon }: StatChipProps) => {
  let trendColor = 'text-gray-500';
  let trendBgColor = 'bg-gray-100 dark:bg-gray-700';
  let trendIcon = null;
  
  if (trend === 'up') {
    trendColor = 'text-green-600 dark:text-green-400';
    trendBgColor = 'bg-green-100 dark:bg-green-900/30';
    trendIcon = (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    );
  } else if (trend === 'down') {
    trendColor = 'text-red-600 dark:text-red-400';
    trendBgColor = 'bg-red-100 dark:bg-red-900/30';
    trendIcon = (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    );
  }
  
  return (
    <div className="flex flex-col">
      <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</div>
      <div className="flex items-center mt-1">
        <div className="text-2xl font-bold text-gray-900 dark:text-white mr-2">
          {icon && <span className="mr-1">{icon}</span>}
          {value}
        </div>
        
        {trendValue && (
          <div className={`flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${trendColor} ${trendBgColor}`}>
            {trendIcon && <span className="mr-0.5">{trendIcon}</span>}
            {trendValue}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatChip;
