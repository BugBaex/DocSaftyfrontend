import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5001";

export const signup = (data) =>
  axios.post(`${API}/auth/register`, data);

export const login = (data) =>
  axios.post(`${API}/auth/login`, data);

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const getAuthHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};