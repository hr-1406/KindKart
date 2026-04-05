import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API endpoints
export const userAPI = {
  register: async (userData) => {
    try {
      const response = await api.post('/api/users/register', userData);
      // Backend returns { message: "...", user: {...} }
      return { success: true, data: response.data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Registration failed',
      };
    }
  },

  login: async (credentials) => {
    try {
      const response = await api.post('/api/users/login', credentials);
      // Backend returns { message: "...", user: {...} }
      return { success: true, data: response.data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed',
      };
    }
  },

  getUserById: async (userId) => {
    try {
      const response = await api.get(`/api/users/${userId}`);
      return { success: true, data: response.data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch user',
      };
    }
  },

  updateUser: async (userId, updates) => {
    try {
      const response = await api.put(`/api/users/${userId}`, updates);
      return { success: true, data: response.data.user };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update user',
      };
    }
  },
};

// Item API endpoints
export const itemAPI = {
  getAllItems: async () => {
    try {
      const response = await api.get('/api/items');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch items',
      };
    }
  },

  addItem: async (itemData) => {
    try {
      const response = await api.post('/api/items', itemData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to add item',
      };
    }
  },

  getUserItems: async (userId) => {
    try {
      const response = await api.get(`/api/items/user/${userId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch user items',
      };
    }
  },

  getItemById: async (itemId) => {
    try {
      const response = await api.get(`/api/items/${itemId}`);
      return { success: true, data: response.data.item };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to fetch item',
      };
    }
  },

  updateItem: async (itemId, itemData) => {
    try {
      const response = await api.put(`/api/items/${itemId}`, itemData);
      return { success: true, data: response.data.item };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to update item',
      };
    }
  },

  deleteItem: async (itemId, userId) => {
    try {
      const response = await api.delete(`/api/items/${itemId}?userId=${userId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to delete item',
      };
    }
  },
};

export default api;
