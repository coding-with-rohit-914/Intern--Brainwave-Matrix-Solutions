import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

let authToken = null;

export const setAuthToken = (token) => {
    authToken = token;
    if (token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        delete api.defaults.headers.common['Authorization'];
    }
};

export const authAPI = {
    setToken: setAuthToken,

    register: (userData) => api.post('/auth/register', userData),

    login: (credentials) => api.post('/auth/login', credentials),

    getMe: () => api.get('/auth/me'),
};

export const postsAPI = {
    getAll: (page = 1, limit = 10) =>
        api.get(`/posts?page=${page}&limit=${limit}`),

    getById: (id) => api.get(`/posts/${id}`),

    create: (postData) => api.post('/posts', postData),

    update: (id, postData) => api.put(`/posts/${id}`, postData),

    delete: (id) => api.delete(`/posts/${id}`),

    like: (id) => api.post(`/posts/${id}/like`),
};

export const commentsAPI = {
    getByPost: (postId, page = 1, limit = 10) =>
        api.get(`/comments/${postId}?page=${page}&limit=${limit}`),

    create: (postId, content) =>
        api.post(`/comments/${postId}`, { content }),

    update: (id, content) =>
        api.put(`/comments/${id}`, { content }),

    delete: (id) => api.delete(`/comments/${id}`),

    like: (id) => api.post(`/comments/${id}/like`),
};

export default api;