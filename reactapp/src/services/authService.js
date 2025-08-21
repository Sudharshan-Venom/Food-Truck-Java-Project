import axios from 'axios';

// The base URL for your authentication endpoints
const API_URL = 'http://localhost:8080/api/auth/';

/**
 * Sends a registration request to the backend.
 */
const signup = (userData) => {
    return axios.post(API_URL + 'signup', userData);
};

/**
 * Sends a login request and stores the user data/token on success.
 */
const login = async (credentials) => {
    const response = await axios.post(API_URL + 'login', credentials);
    if (response.data.token) {
        // Store the user object (which includes the token) in local storage
        localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
};

/**
 * Removes the user data/token from local storage.
 */
const logout = () => {
    localStorage.removeItem('user');
};

/**
 * Retrieves the current user data from local storage.
 */
const getCurrentUser = () => {
    try {
        return JSON.parse(localStorage.getItem('user'));
    } catch (e) {
        return null; // Return null if parsing fails or item doesn't exist
    }
};

const AuthService = {
    signup,
    login,
    logout,
    getCurrentUser,
};

export default AuthService;