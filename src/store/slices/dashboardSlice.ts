import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { DashboardState } from '../../types';
import { fetchDashboardData as apiFetchData } from '../../services/api';
import { mockDashboardData } from '../../data/mockData';

export const getDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Return mock data instead of API call
      return mockDashboardData;
    } catch (error) {
      return rejectWithValue('Failed to fetch data');
    }
  }
);

const initialState: DashboardState = {
  data: null,
  loading: false,
  error: null,
  activePage: 'dashboard',
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setActivePage: (state, action) => {
      state.activePage = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setActivePage, clearError } = dashboardSlice.actions;
export default dashboardSlice.reducer;