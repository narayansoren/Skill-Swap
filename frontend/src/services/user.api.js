import api from './api.js';

export const userApi = {
  getMe: () => api.get('/users/me'),
  updateMe: (data) => api.patch('/users/me', data),
  uploadAvatar: (formData) =>
    api.post('/users/me/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getById: (id) => api.get(`/users/${id}`),
  getAll: (params) => api.get('/users', { params }),

  // Profiles
  getMyProfile: () => api.get('/profiles/me'),
  updateMyProfile: (data) => api.patch('/profiles/me', data),
  getAllProfiles: (params) => api.get('/profiles', { params }),
  getProfileByUserId: (userId) => api.get(`/profiles/${userId}`),

  // Skills
  getAllSkills: (params) => api.get('/skills', { params }),
  getSkillById: (id) => api.get(`/skills/${id}`),
};
