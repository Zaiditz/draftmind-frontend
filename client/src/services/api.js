import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 30000,
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("dm_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally — clear token and reload
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("dm_token");
      localStorage.removeItem("dm_user");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

// ── Auth
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login:    (data) => api.post("/auth/login", data),
  getMe:    ()     => api.get("/auth/me"),
};

// ── Generate
export const generateAPI = {
  create: (data) => api.post("/generate", data),
};

// ── History
export const historyAPI = {
  getAll:    (params) => api.get("/history", { params }),
  getOne:    (id)     => api.get(`/history/${id}`),
  deleteOne: (id)     => api.delete(`/history/${id}`),
};

export default api;
