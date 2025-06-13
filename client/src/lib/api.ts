import axios from 'axios';
import { IdeaRequest, IdeaResponse, InsightsResponse, AuthResponse, User } from 'shared';

// Create axios instance with default config
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API methods
export const ideaAPI = {
  generateIdea: async (data: IdeaRequest): Promise<IdeaResponse> => {
    const response = await api.post<IdeaResponse>('/ideas', data);
    return response.data;
  },
  
  getSavedIdeas: async (): Promise<IdeaResponse[]> => {
    const response = await api.get<IdeaResponse[]>('/ideas');
    return response.data;
  },
};

export const insightAPI = {
  getInsights: async (): Promise<InsightsResponse> => {
    const response = await api.get<InsightsResponse>('/insights');
    return response.data;
  },
  
  uploadInsights: async (data: InsightsResponse): Promise<InsightsResponse> => {
    const response = await api.post<InsightsResponse>('/insights', data);
    return response.data;
  },
  
  exportInsights: async (): Promise<Blob> => {
    const response = await api.get<Blob>('/insights/export', {
      responseType: 'blob',
    });
    return response.data;
  },
};

export const authAPI = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },
  
  register: async (email: string, password: string, name?: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', { email, password, name });
    return response.data;
  },
  
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return null;
      
      const response = await api.get<User>('/auth/me');
      return response.data;
    } catch (error) {
      localStorage.removeItem('token');
      return null;
    }
  },
};

export default api;
