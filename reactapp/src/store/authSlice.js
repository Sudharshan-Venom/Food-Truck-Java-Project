import { createSlice } from '@reduxjs/toolkit';
import AuthService from '../services/authService';

const user = AuthService.getCurrentUser();

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        isAuthenticated: !!user,
        user: user,
    },
    reducers: {
        loginSuccess: (state, action) => {
            state.isAuthenticated = true;
            state.user = action.payload;
        },
        logoutSuccess: (state) => {
            state.isAuthenticated = false;
            state.user = null;
        },
    },
});

export const { loginSuccess, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;