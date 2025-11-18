import axios from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const AxiosClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

AxiosClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
        return config;
    }
);

export default AxiosClient;
