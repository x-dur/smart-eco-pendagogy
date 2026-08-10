import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';
import type { ApiResponse } from '@/types';

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

const apiClient: AxiosInstance = axios.create({
  baseURL: '/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = Cookies.get('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => Promise.reject(error),
);

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  get: async <T>(url: string): Promise<ApiResponse<T>> => {
    if (USE_MOCK) {
      await delay(500);
      return { status: 'success', data: null as T, message: 'Mock GET Success' };
    }
    const response = await apiClient.get<ApiResponse<T>>(url);
    return response.data;
  },
  post: async <T>(url: string, data?: unknown): Promise<ApiResponse<T>> => {
    if (USE_MOCK) {
      await delay(500);
      return { status: 'success', data: null as T, message: 'Mock POST Success' };
    }
    const response = await apiClient.post<ApiResponse<T>>(url, data);
    return response.data;
  },
};
