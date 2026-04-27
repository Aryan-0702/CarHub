import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

// Add a request interceptor to attach the JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// Cars
export const getCars = (params) => api.get('/cars', { params });
export const getCar = (id) => api.get(`/cars/${id}`);
export const getMyCars = () => api.get('/cars/my');
export const createCar = (data) => api.post('/cars', data);
export const updateCar = (id, data) => api.put(`/cars/${id}`, data);
export const deleteCar = (id) => api.delete(`/cars/${id}`);
export const uploadImages = (formData) => api.post('/cars/upload', formData, {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Wishlist
export const getWishlistItems = () => api.get('/wishlist');
export const addToWishlist = (carId) => api.post('/wishlist', { carId });
export const removeFromWishlist = (carId) => api.delete(`/wishlist/${carId}`);

// Chat
export const getOrCreateConversation = (data) => api.post('/chat/conversation', data);
export const getUserConversations = () => api.get('/chat/conversations');
export const getMessages = (conversationId) => api.get(`/chat/messages/${conversationId}`);

export default api;
