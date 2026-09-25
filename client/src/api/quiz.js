import API from './axios';

export const startQuiz = (data) => API.post('/quiz/start', data);
export const submitQuiz = (attemptId, data) => API.post(`/quiz/${attemptId}/submit`, data);
export const getQuizHistory = () => API.get('/quiz/history');
export const getQuizAttempt = (attemptId) => API.get(`/quiz/${attemptId}`);
