import API from './axios';

export const getAdminStats = () => API.get('/admin/stats');
export const getAdminUsers = () => API.get('/admin/users');
export const updateUserRole = (id, role) => API.patch(`/admin/users/${id}/role`, { role });
export const deleteUser = (id) => API.delete(`/admin/users/${id}`);

export const getAdminQuestions = (params) => API.get('/admin/questions', { params });
export const getAdminQuestion = (id) => API.get(`/admin/questions/${id}`);
export const createQuestion = (data) => API.post('/admin/questions', data);
export const updateQuestion = (id, data) => API.put(`/admin/questions/${id}`, data);
export const deleteQuestion = (id) => API.delete(`/admin/questions/${id}`);
