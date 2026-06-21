import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import type { SalesDataPoint } from '../../types';

type Props = { data: SalesDataPoint[] };

const SalesChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Sales Comparison
      </h3>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} />
          <Legend />
          <Bar dataKey="online" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="offline" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;