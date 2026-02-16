import axios from 'axios';

const API_URL = 'http://localhost:5000/api';
export const IMAGE_BASE_URL = 'http://localhost:5000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Helper to create FormData
const createFormData = (data: any) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
        if (data[key] !== null && data[key] !== undefined) {
            // Map imageFile to image for NestJS backend compatibility
            const apiKey = key === 'imageFile' ? 'image' : key;
            formData.append(apiKey, data[key]);
        }
    });
    return formData;
};

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const authAPI = {
    login: (credentials: any) => api.post('/auth/login', credentials),
};

export const productAPI = {
    getAll: () => api.get('/products'),
    create: (data: any) => api.post('/products', createFormData(data), {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    update: (id: number, data: any) => api.put(`/products/${id}`, createFormData(data), {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    delete: (id: number) => api.delete(`/products/${id}`),
};

export const categoryAPI = {
    getAll: () => api.get('/categories'),
    create: (data: any) => api.post('/categories', createFormData(data), {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    update: (id: number, data: any) => api.put(`/categories/${id}`, createFormData(data), {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    delete: (id: number) => api.delete(`/categories/${id}`),
};

export const bannerAPI = {
    getAll: () => api.get('/banners'),
    create: (data: any) => api.post('/banners', createFormData(data), {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    update: (id: number, data: any) => api.put(`/banners/${id}`, createFormData(data), {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    delete: (id: number) => api.delete(`/banners/${id}`),
};

export const orderAPI = {
    getAll: () => api.get('/orders'),
    updateStatus: (id: number, status: string) => api.patch(`/orders/${id}/status`, { status }),
    delete: (id: number) => api.delete(`/orders/${id}`),
};

export default api;
