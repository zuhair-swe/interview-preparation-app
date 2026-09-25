import API from './axios';

export const getQuestions = (params) => API.get('/questions', { params });
export const getQuestionById = (id) => API.get(`/questions/${id}`);
