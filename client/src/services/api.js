const API_BASE = '/api';

// Helper for HTTP requests
const request = async (url, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'API Request failed');
  }

  return data;
};

export const api = {
  // Projects
  getProjects: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/projects${query ? `?${query}` : ''}`);
  },
  getProjectById: (id) => request(`/projects/${id}`),
  createProject: (data, token) =>
    request('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { Authorization: `Bearer ${token}` }
    }),
  updateProject: (id, data, token) =>
    request(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: { Authorization: `Bearer ${token}` }
    }),
  deleteProject: (id, token) =>
    request(`/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    }),

  // Inquiries
  submitInquiry: (data) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  getInquiries: (token) =>
    request('/inquiries', {
      headers: { Authorization: `Bearer ${token}` }
    }),
  updateInquiryStatus: (id, status, token) =>
    request(`/inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
      headers: { Authorization: `Bearer ${token}` }
    }),
  deleteInquiry: (id, token) =>
    request(`/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    }),

  // Calculators
  calculateSolar: (data) =>
    request('/calculator/solar', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
  calculateConstruction: (data) =>
    request('/calculator/construction', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  // Stats & System Health
  getStats: () => request('/stats'),
  getHealth: () => request('/health'),

  // Auth
  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
  getMe: (token) =>
    request('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    }),

  // AI & RAG Assistant
  askAi: (question, topK = 4) =>
    request('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ question, topK })
    }),
  searchRag: (question, topK = 3) =>
    request('/ai/search', {
      method: 'POST',
      body: JSON.stringify({ question, topK })
    }),
  getAiStatus: () => request('/ai/status'),
  reindexRag: (token) =>
    request('/ai/reindex', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }
    })
};
