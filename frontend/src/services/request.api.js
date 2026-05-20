import api from './api.js';

export const requestApi = {
  create: (data) => api.post('/requests', data),
  getMine: (params) => api.get('/requests/mine', { params }),
  getSent: (params) => api.get('/requests/sent', { params }),
  getReceived: (params) => api.get('/requests/received', { params }),
  getById: (id) => api.get(`/requests/${id}`),
  accept: (id) => api.patch(`/requests/${id}/accept`),
  reject: (id) => api.patch(`/requests/${id}/reject`),
  cancel: (id) => api.patch(`/requests/${id}/cancel`),
};
