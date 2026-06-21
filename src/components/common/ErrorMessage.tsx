import React from 'react';
import { useAppDispatch } from '../../store/hooks';
import { getDashboardData } from '../../store/slices/dashboardSlice';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Something went wrong
        </h3>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{message}</p>
      </div>
      <button
        onClick={() => dispatch(getDashboardData())}
        className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorMessage;