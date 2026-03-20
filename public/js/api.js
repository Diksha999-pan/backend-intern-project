const API_BASE = 'http://localhost:5000/api/v1';

const getToken = () => localStorage.getItem('token');

const apiRequest = async (endpoint, method = 'GET', body = null) => {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(`${API_BASE}${endpoint}`, options);
  return response.json();
};

// Auth API calls
const authAPI = {
  register: (data) => apiRequest('/auth/register', 'POST', data),
  login:    (data) => apiRequest('/auth/login',    'POST', data),
  getMe:    ()     => apiRequest('/auth/me')
};

// Tasks API calls
const tasksAPI = {
  getAll:  ()       => apiRequest('/tasks'),
  getOne:  (id)     => apiRequest(`/tasks/${id}`),
  create:  (data)   => apiRequest('/tasks',     'POST',   data),
  update:  (id, data) => apiRequest(`/tasks/${id}`, 'PUT', data),
  delete:  (id)     => apiRequest(`/tasks/${id}`, 'DELETE')
};