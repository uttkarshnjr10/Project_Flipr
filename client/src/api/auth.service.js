import httpClient from './httpClient';
import { ENDPOINTS } from './endpoints';

export const loginAdmin = async (credentials) => {
    const response = await httpClient.post(ENDPOINTS.ADMIN_LOGIN, credentials);
    return response.data;
};

export const registerAdmin = async (credentials) => {
    const response = await httpClient.post(ENDPOINTS.ADMIN_REGISTER, credentials);
    return response.data;
};


export const logoutAdmin = async () => {
    try {
        const response = await httpClient.post(ENDPOINTS.ADMIN_LOGOUT);
        return response.data;
    } catch (error) {
        console.error("Logout error:", error);
        throw error;
    }
};