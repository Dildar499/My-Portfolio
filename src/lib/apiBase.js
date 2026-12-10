// Single source of truth for the backend API base URL.
// VITE_* variables are public in the browser build, so only the API URL lives here.
const devFallback = import.meta.env.DEV ? "http://localhost:5000/api" : "";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  devFallback
).replace(/\/$/, "");
