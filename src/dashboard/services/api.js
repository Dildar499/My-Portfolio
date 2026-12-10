import { clearSession, getToken } from "./auth";
import { API_BASE_URL } from "@/lib/apiBase";

export { API_BASE_URL };

export class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { Accept: "application/json" };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      "Can't reach the backend. Make sure it is running on port 5000.",
    );
  }

  const text = await response.text();
  let data = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && (data.message || data.error)) ||
      `Request failed with status ${response.status}`;

    if (response.status === 401 && auth) {
      clearSession();
      window.dispatchEvent(new Event("dashboard:unauthorized"));
    }

    throw new ApiError(message, response.status, data);
  }

  return data;
}

export const homeApi = {
  get: () => request("/home-page", { auth: false }),
  update: (payload) =>
    request("/home-page", { method: "PUT", body: payload }),
};

export const projectsApi = {
  list: async () => {
    const data = await request("/projects", { auth: false });
    return Array.isArray(data?.Portfolios) ? data.Portfolios : [];
  },
  create: (payload) =>
    request("/projects", { method: "POST", body: payload }),
  update: (id, payload) =>
    request(`/projects/${id}`, { method: "PUT", body: payload }),
  remove: (id) => request(`/projects/${id}`, { method: "DELETE" }),
};

export const blogsApi = {
  list: async () => {
    const data = await request("/blogs", { auth: false });
    return Array.isArray(data) ? data : [];
  },
  create: (payload) => request("/blogs", { method: "POST", body: payload }),
  update: (id, payload) =>
    request(`/blogs/${id}`, { method: "PUT", body: payload }),
  remove: (id) => request(`/blogs/${id}`, { method: "DELETE" }),
};

export const messagesApi = {
  list: async () => {
    const data = await request("/messages");
    if (Array.isArray(data?.messages)) return data.messages;
    return Array.isArray(data) ? data : [];
  },
  send: (payload) =>
    request("/messages", { method: "POST", body: payload, auth: false }),
  markRead: (id) =>
    request(`/messages/${id}/read`, { method: "PATCH" }),
  remove: (id) => request(`/messages/${id}`, { method: "DELETE" }),
};

export const authApi = {
  login: (email, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    }),
  me: () => request("/auth/me"),
};
