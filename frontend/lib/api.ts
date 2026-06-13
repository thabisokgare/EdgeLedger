import axios, { AxiosInstance, AxiosError } from 'axios';
import { ApiResponse, Trade, TradeStats, User } from './types';
import { API_BASE_URL, API_TIMEOUT, STORAGE_KEYS } from './constants';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.client.interceptors.request.use((config) => {
      const token = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) : null;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - redirect to login
          if (typeof window !== 'undefined') {
            localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
            localStorage.removeItem(STORAGE_KEYS.USER);
            window.location.href = '/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth Endpoints
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> {
    try {
      const response = await this.client.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async signup(email: string, password: string, name: string): Promise<ApiResponse<{ token: string; user: User }>> {
    try {
      const response = await this.client.post('/auth/signup', { email, password, name });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await this.client.post('/auth/logout');
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getProfile(): Promise<ApiResponse<User>> {
    try {
      const response = await this.client.get('/auth/profile');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Trades Endpoints
  async getTrades(page = 1, pageSize = 10): Promise<ApiResponse<Trade[]>> {
    try {
      const response = await this.client.get('/trades', {
        params: { page, pageSize },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getTrade(id: string): Promise<ApiResponse<Trade>> {
    try {
      const response = await this.client.get(`/trades/${id}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async createTrade(data: Partial<Trade>): Promise<ApiResponse<Trade>> {
    try {
      const response = await this.client.post('/trades', data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updateTrade(id: string, data: Partial<Trade>): Promise<ApiResponse<Trade>> {
    try {
      const response = await this.client.put(`/trades/${id}`, data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async deleteTrade(id: string): Promise<ApiResponse<void>> {
    try {
      const response = await this.client.delete(`/trades/${id}`);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Analytics Endpoints
  async getStats(): Promise<ApiResponse<TradeStats>> {
    try {
      const response = await this.client.get('/analytics/stats');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getEquityCurve(): Promise<ApiResponse<any>> {
    try {
      const response = await this.client.get('/analytics/equity');
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Error Handling
  private handleError(error: any): Error {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      return new Error(message);
    }
    return error instanceof Error ? error : new Error('An unknown error occurred');
  }
}

export const apiClient = new ApiClient();
