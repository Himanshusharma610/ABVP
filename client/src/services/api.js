import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_data");
      // Redirect to login if on admin pages
      if (window.location.pathname.startsWith("/admin")) {
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

// ── Complaint API ────────────────────────────────────────
export const complaintApi = {
  // Public: Submit a complaint
  submit: (data) => api.post("/complaints", data),

  // Public: Track a complaint by ticket ID
  track: (ticketId) => api.get(`/complaints/track/${ticketId}`),

  // Admin: Get all complaints with filters
  getAll: (params) => api.get("/complaints", { params }),

  // Admin: Get complaint by ID
  getById: (id) => api.get(`/complaints/${id}`),

  // Admin: Update complaint status
  updateStatus: (id, data) => api.put(`/complaints/${id}/status`, data),

  // Admin: Get statistics
  getStats: () => api.get("/complaints/stats"),
};

// ── Auth API ─────────────────────────────────────────────
export const authApi = {
  login: (credentials) => api.post("/auth/login", credentials),
  getMe: () => api.get("/auth/me"),
};

export default api;
