import axios from 'axios';

const API_URL = 'http://localhost:5000/api'; // Replace with your actual API URL

export const signIn = async (email: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/auth/signin`, { email, password });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Sign in failed');
    }
};

export const signUp = async (name: string, email: string, password: string) => {
    try {
        const response = await axios.post(`${API_URL}/auth/signup`, { name, email, password });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Sign up failed');
    }
};

export const getCurrentUser = async () => {
    try {
        const response = await axios.get(`${API_URL}/auth/current-user`);
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch current user');
    }
};