import api from './api.js';

export const reviewApi = {
  create: (data) => api.post('/reviews', data),
  getMyReviews: () => api.get('/reviews/me'),
  getForUser: (userId) => api.get(`/reviews/user/${userId}`),
  delete: (id) => api.delete(`/reviews/${id}`),
};
