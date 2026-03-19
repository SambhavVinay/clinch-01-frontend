import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://ijgwqdiuyweofdd-clinch-01-backend.hf.space";

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: { "Content-Type": "application/json" },
});

// Attach token from localStorage for protected routes
api.interceptors.request.use((config) => {
  if (typeof window === "undefined") return config;
  const stored = localStorage.getItem("user");
  if (stored) {
    try {
      const { token } = JSON.parse(stored);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {
      // ignore
    }
  }
  return config;
});

// Optional: on 401 clear user and redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("user");
      // Let the caller handle redirect if needed (e.g. write page)
    }
    return Promise.reject(err);
  }
);
