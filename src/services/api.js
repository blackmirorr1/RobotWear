import axios from 'axios';

// تغيير الرابط حسب عنوان السيرفر المحلي أو السيرفر المستضاف
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============= AUTH APIs =============
export const authAPI = {
  register: (userData) => api.post('register/', userData),
  login: (credentials) => api.post('login/', credentials),
  logout: () => api.post('logout/'),
  getMe: () => api.get('me/'),
};

// ============= PRODUCTS APIs =============
export const productsAPI = {
  getAll: (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.search) queryParams.append('search', params.search);
    if (params.category) queryParams.append('category', params.category);
    if (params.minPrice) queryParams.append('min_price', params.minPrice);
    if (params.maxPrice) queryParams.append('max_price', params.maxPrice);
    if (params.ordering) queryParams.append('ordering', params.ordering);
    if (params.page) queryParams.append('page', params.page);
    if (params.pageSize) queryParams.append('page_size', params.pageSize);
    
    const url = queryParams.toString() ? `clothing/?${queryParams.toString()}` : 'clothing/';
    return api.get(url);
  },
  getById: (id) => api.get(`clothing/${id}/`),
  create: (productData) => api.post('clothing/', productData),
  update: (id, productData) => api.put(`clothing/${id}/`, productData),
  delete: (id) => api.delete(`clothing/${id}/`),
  updateStock: (id, stock) => api.patch(`clothing/${id}/`, { stock }),
};

// ============= CATEGORIES APIs =============
export const categoriesAPI = {
  getAll: () => api.get('categories/'),
  getById: (id) => api.get(`categories/${id}/`),
};

// ============= CART APIs =============
export const cartAPI = {
  getAll: () => api.get('cart/'),
  add: (itemData) => api.post('cart/', itemData),
  update: (id, quantity) => api.put(`cart/${id}/`, { quantity }),
  remove: (id) => api.delete(`cart/${id}/`),
  clear: () => api.delete('cart/'),
};

// ============= ORDERS APIs =============
export const ordersAPI = {
  getAll: () => api.get('orders/'),
  getById: (id) => api.get(`orders/${id}/`),
  create: (orderData) => api.post('orders/', orderData),
  updateStatus: (id, status) => api.patch(`orders/${id}/status/`, { status }),
};

// ============= REVIEWS APIs =============
export const reviewsAPI = {
  getAll: (productId) => api.get(`reviews/?clothing_item=${productId}`),
  create: (reviewData) => api.post('reviews/', reviewData),
  update: (id, reviewData) => api.put(`reviews/${id}/`, reviewData),
  delete: (id) => api.delete(`reviews/${id}/`),
};

// ============= DASHBOARD APIs =============
export const dashboardAPI = {
  getStats: () => api.get('dashboard/stats/'),
};

// ============= ADMIN APIs =============
export const adminAPI = {
  getStats: () => api.get('admin/stats/'),
  getAllOrders: () => api.get('orders/'),
  updateOrderStatus: (id, status) => api.patch(`orders/${id}/status/`, { status }),
};

// ============= CONTACT APIs =============
export const contactAPI = {
  send: (messageData) => api.post('contact/', messageData),
};

// ============= UPLOAD APIs =============
export const uploadAPI = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('upload/image/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;