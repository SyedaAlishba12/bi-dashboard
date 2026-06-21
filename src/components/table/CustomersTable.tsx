import React, { useMemo, useState } from 'react';
import type { Customer } from '../../types';
import AdvancedFilters from './AdvancedFilters';

type Props = {
  data: Customer[];
};

const CustomersTable: React.FC<Props> = ({ data }) => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [region, setRegion] = useState('');
  const [sortKey, setSortKey] = useState<keyof Customer>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  // Advanced filters
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [minRevenue, setMinRevenue] = useState(0);
  const [maxRevenue, setMaxRevenue] = useState(1000000);

  const pageSize = 6;

  const statuses = useMemo(() => Array.from(new Set(data.map((d) => d.status))), [data]);
  const regions = useMemo(() => Array.from(new Set(data.map((d) => d.region))), [data]);

  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();

    return data
      .filter((c) => {
        if (!s) return true;
        return (
          c.name.toLowerCase().includes(s) ||
          c.email.toLowerCase().includes(s) ||
          c.region.toLowerCase().includes(s)
        );
      })
      .filter((c) => (!status ? true : c.status === status))
      .filter((c) => (!region ? true : c.region === region))
      // Date range filter
      .filter((c) => {
        if (!startDate && !endDate) return true;
        const joinDate = new Date(c.joinDate);
        if (startDate && joinDate < startDate) return false;
        if (endDate && joinDate > endDate) return false;
        return true;
      })
      // Revenue range filter
      .filter((c) => c.revenue >= minRevenue && c.revenue <= maxRevenue);
  }, [data, search, status, region, startDate, endDate, minRevenue, maxRevenue]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];

      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return arr;
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const pageData = sorted.slice((page - 1) * pageSize, page * pageSize);

  const onSort = (key: keyof Customer) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const handleClearAdvancedFilters = () => {
    setStartDate(null);
    setEndDate(null);
    setMinRevenue(0);
    setMaxRevenue(1000000);
    setPage(1);
  };

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Revenue', 'Orders', 'Status', 'Region', 'JoinDate', 'LastOrder'];
    const rows = sorted.map((c) => [
      c.name,
      c.email,
      c.revenue,
      c.orders,
      c.status,
      c.region,
      c.joinDate,
      c.lastOrder,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Advanced Filters */}
      <AdvancedFilters
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={(date) => {
          setStartDate(date);
          setPage(1);
        }}
        onEndDateChange={(date) => {
          setEndDate(date);
          setPage(1);
        }}
        minRevenue={minRevenue}
        maxRevenue={maxRevenue}
        onMinRevenueChange={(val) => {
          setMinRevenue(val);
          setPage(1);
        }}
        onMaxRevenueChange={(val) => {
          setMaxRevenue(val);
          setPage(1);
        }}
        onClearFilters={handleClearAdvancedFilters}
      />

      {/* Main Table Card */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
        {/* Header */}
        <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Customers</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{sorted.length} results</p>
          </div>

          <button
            onClick={exportCSV}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium w-full md:w-auto"
          >
            Export CSV
          </button>
        </div>

        {/* Basic Filters */}
        <div className="p-5 border-b border-gray-200 dark:border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            placeholder="Search name / email / region..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <select
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Status</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-900 dark:text-white"
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All Regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60">
              <tr className="text-left text-gray-700 dark:text-gray-300">
                <th className="px-5 py-3 cursor-pointer font-semibold" onClick={() => onSort('name')}>
                  Name {sortKey === 'name' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th className="px-5 py-3 cursor-pointer font-semibold" onClick={() => onSort('revenue')}>
                  Revenue {sortKey === 'revenue' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th className="px-5 py-3 cursor-pointer font-semibold" onClick={() => onSort('orders')}>
                  Orders {sortKey === 'orders' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 cursor-pointer font-semibold" onClick={() => onSort('region')}>
                  Region {sortKey === 'region' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {pageData.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/60">
                  <td className="px-5 py-3">
                    <div className="font-medium text-gray-900 dark:text-white">{c.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{c.email}</div>
                  </td>
                  <td className="px-5 py-3 font-semibold text-gray-900 dark:text-white">
                    ${c.revenue.toLocaleString()}
                  </td>
                  <td className="px-5 py-3 text-gray-900 dark:text-gray-200">{c.orders}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        c.status === 'Active'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                          : c.status === 'Inactive'
                          ? 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                          : c.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-900 dark:text-gray-200">{c.region}</td>
                </tr>
              ))}

              {pageData.length === 0 && (
                <tr>
                  <td className="px-5 py-10 text-center text-gray-500 dark:text-gray-400" colSpan={5}>
                    No customers match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-5 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <button
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-50 text-gray-700 dark:text-gray-300"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>

          <span className="text-sm text-gray-500 dark:text-gray-400">
            Page {page} / {totalPages}
          </span>

          <button
            className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-50 text-gray-700 dark:text-gray-300"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomersTable;