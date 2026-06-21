import axios from 'axios';
import type { DashboardData } from '../types';

const API_BASE = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

export const fetchDashboardData = async (): Promise<DashboardData> => {
  try {
    const [kpis, revenueData, salesData, customerGrowth, categoryData, customers] =
      await Promise.all([
        api.get('/kpis'),
        api.get('/revenueData'),
        api.get('/salesData'),
        api.get('/customerGrowth'),
        api.get('/categoryData'),
        api.get('/customers'),
      ]);

    return {
      kpis: kpis.data,
      revenueData: revenueData.data,
      salesData: salesData.data,
      customerGrowth: customerGrowth.data,
      categoryData: categoryData.data,
      customers: customers.data,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.message || 'Failed to fetch dashboard data');
    }
    throw new Error('An unexpected error occurred');
  }
};