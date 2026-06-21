import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { CustomerGrowthPoint } from '../../types';

type Props = {
  data: CustomerGrowthPoint[];
};

const CustomerGrowthChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Customer Growth
      </h3>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="newCustomersFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="returningCustomersFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Area
            type="monotone"
            dataKey="newCustomers"
            stroke="#8b5cf6"
            fill="url(#newCustomersFill)"
            name="New Customers"
          />
          <Area
            type="monotone"
            dataKey="returningCustomers"
            stroke="#06b6d4"
            fill="url(#returningCustomersFill)"
            name="Returning Customers"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomerGrowthChart;