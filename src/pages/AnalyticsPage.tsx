import React from 'react';
import { useAppSelector } from '../store/hooks';

import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';

import RevenueChart from '../components/dashboard/RevenueChart';
import SalesChart from '../components/dashboard/SalesChart';
import CustomerGrowthChart from '../components/dashboard/CustomerGrowthChart';
import CategoryChart from '../components/dashboard/CategoryChart';

const AnalyticsPage: React.FC = () => {
  const { data, loading, error } = useAppSelector((s) => s.dashboard);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return <EmptyState title="No data" message="Analytics data not available." />;

  return (
    <div className="space-y-6">
      {/* Section 1: Revenue & Sales Trends */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Revenue & Sales Analysis
        </h2>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <RevenueChart data={data.revenueData} />
          <SalesChart data={data.salesData} />
        </div>
      </div>

      {/* Section 2: Customer & Category Breakdown */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Customer & Category Insights
        </h2>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <CustomerGrowthChart data={data.customerGrowth} />
          <CategoryChart data={data.categoryData} />
        </div>
      </div>

      {/* Section 3: Key Metrics Summary */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Key Performance Metrics
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400">Avg Revenue/Customer</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
              ${Math.round(data.kpis.totalRevenue / data.kpis.totalCustomers).toLocaleString()}
            </p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400">Avg Order Value</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
              ${data.kpis.avgOrderValue}
            </p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400">Active Users</p>
            <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
              {data.kpis.activeUsers.toLocaleString()}
            </p>
          </div>

          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-500 dark:text-gray-400">Churn Rate</p>
            <p className="text-xl font-bold text-red-600 dark:text-red-400 mt-1">
              {data.kpis.churnRate}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;