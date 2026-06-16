import axios from "axios";

/* =========================
   AXIOS INSTANCE
   ========================= */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: false
});

/* =========================
   REQUEST INTERCEPTOR
   - Attach JWT ONLY for ADMIN APIs
   ========================= */
api.interceptors.request.use(
  (config) => {
    const isAdminApi =
      config.url?.startsWith("/admin") ||
      window.location.pathname.startsWith("/admin");

    if (isAdminApi) {
      try {
        const raw = localStorage.getItem("auth");
        const auth = raw ? JSON.parse(raw) : null;

        if (auth?.token) {
          config.headers.Authorization = `Bearer ${auth.token}`;
        }
      } catch (e) {
        /* ignore */
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================
   RESPONSE INTERCEPTOR
   - Logout ONLY ADMIN
   ========================= */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAdminPage = window.location.pathname.startsWith("/admin");

    if (
      isAdminPage &&
      (error.response?.status === 401 ||
        error.response?.status === 403)
    ) {
      localStorage.removeItem("auth");
      window.location.href = "/admin/login";
    }

    return Promise.reject(error);
  }
);

/* =========================
   HELPER FOR FILE UPLOADS
   ========================= */
export const uploadConfig = {
  headers: {
    "Content-Type": "multipart/form-data"
  }
};

export default api;
