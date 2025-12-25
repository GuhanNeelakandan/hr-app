import axios from 'axios';

axios.defaults.baseURL = window.__RUNTIME_CONFIG__.SERVICE_BASE_URL;
const token = localStorage.getItem('access_token');
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
axios.defaults.headers.post['Content-Type'] = 'application/json';

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data || error?.message || error;
    console.error(error?.response);
    return Promise.reject(message);
  }
);
