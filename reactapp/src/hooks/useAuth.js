import AuthService from '../services/authService';

export const useAuth = () => {
    const user = AuthService.getCurrentUser();
    const isAuthenticated = !!user;
    const roles = user?.roles || [];

    const hasRole = (role) => {
        return roles.includes(role);
    };

    return { user, isAuthenticated, roles, hasRole };
};