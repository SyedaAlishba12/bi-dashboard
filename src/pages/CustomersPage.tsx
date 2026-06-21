import React from 'react';
import { useAppSelector } from '../store/hooks';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import CustomersTable from '../components/table/CustomersTable';

const CustomersPage: React.FC = () => {
  const { data, loading, error } = useAppSelector((s) => s.dashboard);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return <EmptyState title="No data" message="Customers data not available." />;

  return <CustomersTable data={data.customers} />;
};

export default CustomersPage;