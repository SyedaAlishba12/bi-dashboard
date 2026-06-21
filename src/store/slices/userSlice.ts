import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UserState {
  name: string;
  email: string;
}

const initialState: UserState = {
  name: localStorage.getItem('user-name') || 'Admin User',
  email: localStorage.getItem('user-email') || 'admin@company.com',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<{ name: string; email: string }>) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
      localStorage.setItem('user-name', action.payload.name);
      localStorage.setItem('user-email', action.payload.email);
    },
    clearUser: (state) => {
      state.name = 'Admin User';
      state.email = 'admin@company.com';
      localStorage.removeItem('user-name');
      localStorage.removeItem('user-email');
    },
  },
});

export const { updateProfile, clearUser } = userSlice.actions;
export default userSlice.reducer;