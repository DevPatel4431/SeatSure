import axios from "axios";

// axios instance
const api = axios.create({ baseURL: "/api" });

// add token header
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
