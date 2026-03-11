const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const parseErrorMessage = (payload) => {
  if (payload?.errors?.length) {
    return payload.errors[0].message;
  }
  return payload?.message || "Request failed";
};

const safeParseJson = (text) => {
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
};

const request = async (path, options = {}) => {
  const { method = "GET", token, body } = options;
  const headers = {
    "Content-Type": "application/json"
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const text = await response.text();
  const payload = safeParseJson(text);

  if (!response.ok) {
    throw new Error(parseErrorMessage(payload));
  }

  return payload;
};

export const authApi = {
  register: (payload) => request("/auth/register", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  me: (token) => request("/auth/me", { token })
};

export const taskApi = {
  getAll: (token, status = "all") => request(`/tasks?status=${status}`, { token }),
  create: (token, payload) => request("/tasks", { method: "POST", token, body: payload }),
  update: (token, taskId, payload) =>
    request(`/tasks/${taskId}`, { method: "PUT", token, body: payload }),
  updateStatus: (token, taskId, status) =>
    request(`/tasks/${taskId}/status`, {
      method: "PATCH",
      token,
      body: { status }
    }),
  remove: (token, taskId) => request(`/tasks/${taskId}`, { method: "DELETE", token })
};
