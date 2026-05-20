import api from './api.js';

export const sessionApi = {
  getMine: (params) => api.get('/sessions/mine', { params }),
  getById: (id) => api.get(`/sessions/${id}`),
  update: (id, data) => api.patch(`/sessions/${id}`, data),
  markComplete: (id) => api.patch(`/sessions/${id}/complete`),
  delete: (id) => api.delete(`/sessions/${id}`),
};
