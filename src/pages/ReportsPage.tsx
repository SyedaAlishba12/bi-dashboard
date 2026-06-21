import React from 'react';
import { useAppSelector } from '../store/hooks';

import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';

import CategoryChart from '../components/dashboard/CategoryChart';
import { exportToPDF } from '../utils/pdfExport';

const ReportsPage: React.FC = () => {
  const { data, loading, error } = useAppSelector((s) => s.dashboard);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return <EmptyState title="No data" message="Reports data not available." />;

  const exportSummaryCSV = () => {
    const headers = ['Metric', 'Value'];
    const rows = [
      ['Total Revenue', `$${data.kpis.totalRevenue.toLocaleString()}`],
      ['Total Customers', data.kpis.totalCustomers],
      ['Total Orders', data.kpis.totalOrders],
      ['Monthly Growth', `${data.kpis.monthlyGrowth}%`],
      ['Conversion Rate', `${data.kpis.conversionRate}%`],
      ['Avg Order Value', `$${data.kpis.avgOrderValue}`],
      ['Active Users', data.kpis.activeUsers],
      ['Churn Rate', `${data.kpis.churnRate}%`],
    ];

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'summary-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    exportToPDF('reports-content', 'monthly-report.pdf');
  };

  return (
    <div className="space-y-6">
      {/* Export Buttons */}
      <div className="flex flex-wrap gap-3 justify-end">
        <button
          onClick={exportSummaryCSV}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export CSV
        </button>

        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium shadow-md transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Export as PDF
        </button>
      </div>

      {/* Wrapper for PDF export */}
      <div id="reports-content" className="space-y-6">
        {/* Summary Card */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Performance Summary
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Total Revenue</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                ${data.kpis.totalRevenue.toLocaleString()}
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Total Customers</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                {data.kpis.totalCustomers.toLocaleString()}
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Total Orders</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">
                {data.kpis.totalOrders.toLocaleString()}
              </p>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Monthly Growth</p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400 mt-1">
                +{data.kpis.monthlyGrowth}%
              </p>
            </div>
          </div>
        </div>

        {/* Category Distribution Report */}
        <CategoryChart data={data.categoryData} />

        {/* Revenue by Month Table Report */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Monthly Revenue Report
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-800/60">
                <tr className="text-gray-700 dark:text-gray-300">
                  <th className="px-4 py-3 text-left font-semibold">Month</th>
                  <th className="px-4 py-3 text-right font-semibold">Revenue</th>
                  <th className="px-4 py-3 text-right font-semibold">Target</th>
                  <th className="px-4 py-3 text-right font-semibold">Expenses</th>
                  <th className="px-4 py-3 text-right font-semibold">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {data.revenueData.map((r) => (
                  <tr key={r.month} className="hover:bg-gray-50 dark:hover:bg-gray-800/60">
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{r.month}</td>
                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-200">
                      ${r.revenue.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-200">
                      ${r.target.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-200">
                      ${r.expenses.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-green-600 dark:text-green-400">
                      ${(r.revenue - r.expenses).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;