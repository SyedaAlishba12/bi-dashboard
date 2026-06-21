import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleTheme } from '../../store/slices/themeSlice';

const getTitle = (pathname: string) => {
  if (pathname.startsWith('/dashboard')) return 'Dashboard Overview';
  if (pathname.startsWith('/analytics')) return 'Analytics';
  if (pathname.startsWith('/reports')) return 'Reports';
  if (pathname.startsWith('/customers')) return 'Customers';
  return 'BI Dashboard';
};

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);
  const { pathname } = useLocation();

  const title = getTitle(pathname);

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 md:px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="ml-12 lg:ml-0">
          <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
            {title}
          </h1>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
            Monitor performance and key business metrics
          </p>
        </div>

        <button
          onClick={() => dispatch(toggleTheme())}
          className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700"
        >
          {mode === 'light' ? '🌙' : '☀️'} {mode === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>
    </header>
  );
};

export default Header;