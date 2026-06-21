import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-gray-200 dark:border-gray-700 rounded-full" />
        <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin" />
      </div>
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
        Loading dashboard data...
      </p>
    </div>
  );
};

export default LoadingSpinner;