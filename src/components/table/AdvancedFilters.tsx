import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface AdvancedFiltersProps {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  minRevenue: number;
  maxRevenue: number;
  onMinRevenueChange: (value: number) => void;
  onMaxRevenueChange: (value: number) => void;
  onClearFilters: () => void;
}

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  minRevenue,
  maxRevenue,
  onMinRevenueChange,
  onMaxRevenueChange,
  onClearFilters,
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-5 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Advanced Filters
        </h3>
        <button
          onClick={onClearFilters}
          className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Date Range */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
            Join Date Range
          </label>
          <div className="flex gap-2">
            <DatePicker
              selected={startDate}
              onChange={onStartDateChange}
              selectsStart
              startDate={startDate || undefined}
              endDate={endDate || undefined}
              placeholderText="Start Date"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
              dateFormat="yyyy-MM-dd"
            />
            <DatePicker
              selected={endDate}
              onChange={onEndDateChange}
              selectsEnd
              startDate={startDate || undefined}
              endDate={endDate || undefined}
              minDate={startDate || undefined}
              placeholderText="End Date"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
              dateFormat="yyyy-MM-dd"
            />
          </div>
        </div>

        {/* Revenue Range */}
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
            Revenue Range: ${minRevenue.toLocaleString()} - ${maxRevenue.toLocaleString()}
          </label>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 dark:text-gray-400 w-12">Min:</span>
              <input
                type="range"
                min="0"
                max="1000000"
                step="10000"
                value={minRevenue}
                onChange={(e) => onMinRevenueChange(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <span className="text-xs font-medium text-gray-900 dark:text-white w-20">
                ${minRevenue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 dark:text-gray-400 w-12">Max:</span>
              <input
                type="range"
                min="0"
                max="1000000"
                step="10000"
                value={maxRevenue}
                onChange={(e) => onMaxRevenueChange(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
              <span className="text-xs font-medium text-gray-900 dark:text-white w-20">
                ${maxRevenue.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFilters;