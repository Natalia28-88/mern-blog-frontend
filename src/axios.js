import axios from 'axios';

const instance = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

instance.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;

// const instance = axios.create({
//   baseURL: 'http://localhost:4444',
// });

// instance.interceptors.request.use((config) => {
//   config.headers.Authorization = window.localStorage.getItem('token');
//   return config;
// });

// export default instance;
