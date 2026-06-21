import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import type { CategoryDataPoint } from '../../types';

type Props = {
  data: CategoryDataPoint[];
};

const CategoryChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Category Distribution
      </h3>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={105}
          >
            {data.map((entry, index) => (
              <Cell key={entry.name + index} fill={entry.color} />
            ))}
          </Pie>

          <Tooltip formatter={(value) => [`${Number(value)}%`, 'Share']} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;