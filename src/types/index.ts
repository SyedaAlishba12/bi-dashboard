export interface KPIData {
  totalRevenue: number;
  totalCustomers: number;
  totalOrders: number;
  monthlyGrowth: number;
  conversionRate: number;
  avgOrderValue: number;
  activeUsers: number;
  churnRate: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  target: number;
  expenses: number;
}

export interface SalesDataPoint {
  month: string;
  online: number;
  offline: number;
  total: number;
}

export interface DashboardData {
  kpis: KPIData;
  revenueData: RevenueDataPoint[];
  salesData: SalesDataPoint[];
  customerGrowth: CustomerGrowthPoint[];
  categoryData: CategoryDataPoint[];
  customers: Customer[];
}

export interface DashboardState {
  data: DashboardData | null;
  loading: boolean;
  error: string | null;
  activePage: string;
}

export interface ThemeState {
  mode: 'light' | 'dark';
}

export interface CustomerGrowthPoint {
  month: string;
  newCustomers: number;
  returningCustomers: number;
  totalCustomers: number;
}

export interface CategoryDataPoint {
  name: string;
  value: number;
  color: string;
}

export type CustomerStatus = 'Active' | 'Inactive' | 'Pending' | 'Churned';
export type CustomerRegion =
  | 'North America'
  | 'Europe'
  | 'Asia'
  | 'South America'
  | 'Africa';

export interface Customer {
  id: number;
  name: string;
  email: string;
  revenue: number;
  orders: number;
  status: CustomerStatus;
  region: CustomerRegion;
  joinDate: string;
  lastOrder: string;
}