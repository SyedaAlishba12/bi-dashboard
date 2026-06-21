import React from 'react';

export type KPICardProps = {
  title: string;
  value: string;
  icon: string;
  trend?: number;
  color?: 'blue' | 'green' | 'purple' | 'orange';
};

const colorMap: Record<NonNullable<KPICardProps['color']>, string> = {
  blue: 'bg-blue-500',
  green: 'bg-emerald-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
};

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  icon,
  trend,
  color = 'blue',
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>

          {typeof trend === 'number' && (
            <p className={`mt-2 text-xs font-semibold ${trend >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
              <span className="ml-1 font-normal text-gray-400">vs last month</span>
            </p>
          )}
        </div>

        <div className={`w-10 h-10 ${colorMap[color]} rounded-lg flex items-center justify-center text-white`}>
          <span className="text-lg">{icon}</span>
        </div>
      </div>
    </div>
  );
};

export default KPICard;