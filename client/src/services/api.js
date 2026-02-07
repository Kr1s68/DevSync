const API_URL = 'http://localhost:5000/api';

// Generic API call function
const apiCall = async (endpoint, method = 'GET', data = null) => {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API call error:', error);
    throw error;
  }
};

// Tasks API
export const tasksAPI = {
  getAll: () => apiCall('/tasks'),
  getByProject: (projectId) => apiCall(`/tasks/project/${projectId}`),
  getById: (id) => apiCall(`/tasks/${id}`),
  create: (task) => apiCall('/tasks', 'POST', task),
  update: (id, task) => apiCall(`/tasks/${id}`, 'PATCH', task),
  delete: (id) => apiCall(`/tasks/${id}`, 'DELETE'),
};

// Projects API
export const projectsAPI = {
  getAll: () => apiCall('/projects'),
  getById: (id) => apiCall(`/projects/${id}`),
  create: (project) => apiCall('/projects', 'POST', project),
  update: (id, project) => apiCall(`/projects/${id}`, 'PATCH', project),
  delete: (id) => apiCall(`/projects/${id}`, 'DELETE'),
};

// Users API
export const usersAPI = {
  getAll: () => apiCall('/users'),
  getById: (id) => apiCall(`/users/${id}`),
  create: (user) => apiCall('/users', 'POST', user),
  update: (id, user) => apiCall(`/users/${id}`, 'PATCH', user),
  delete: (id) => apiCall(`/users/${id}`, 'DELETE'),
};
