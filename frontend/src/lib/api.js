import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const apiClient = axios.create({
  baseURL: API,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("bk_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  register: (data) => apiClient.post("/auth/register", data).then((r) => r.data),
  login: (data) => apiClient.post("/auth/login", data).then((r) => r.data),
  me: () => apiClient.get("/auth/me").then((r) => r.data),
};

export const productsApi = {
  list: () => apiClient.get("/products").then((r) => r.data),
};

export const ordersApi = {
  create: (data) => apiClient.post("/orders", data).then((r) => r.data),
  mine: () => apiClient.get("/orders/mine").then((r) => r.data),
};

export const adminApi = {
  listOrders: () => apiClient.get("/admin/orders").then((r) => r.data),
  updateStatus: (id, status) =>
    apiClient.patch(`/admin/orders/${id}/status`, { status }).then((r) => r.data),
  stats: () => apiClient.get("/admin/stats").then((r) => r.data),
};
