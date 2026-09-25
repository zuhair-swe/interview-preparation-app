import API from './axios';

export const toggleFavorite = (questionId) =>
  API.post(`/users/favorites/${questionId}`);
export const toggleComplete = (questionId) =>
  API.post(`/users/complete/${questionId}`);
export const getStats = () => API.get('/users/stats');
