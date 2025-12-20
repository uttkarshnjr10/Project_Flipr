import httpClient from './httpClient';
import { ENDPOINTS } from './endpoints';

export const loginAdmin = async (credentials) => {
    // credentials = { email, password }
    const response = await httpClient.post(ENDPOINTS.ADMIN_LOGIN, credentials);
    return response.data;
};

export const registerAdmin = async (credentials) => {
    const response = await httpClient.post(ENDPOINTS.ADMIN_REGISTER, credentials);
    return response.data;
};