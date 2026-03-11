// src/app/axiosConfig.js
import axios from "axios";

// Create axios instance
const instance = axios.create({
  baseURL: "http://localhost:5000/api", 
});

// Request interceptor to attach token
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; 
  }
  return config;
});

// Optional: response interceptor to handle global errors
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log error
    console.error("Axios error:", error.response || error.message);
    return Promise.reject(error);
  }
);

export default instance;