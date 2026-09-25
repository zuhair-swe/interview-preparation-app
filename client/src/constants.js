export const CATEGORIES = [
  'All',
  'JavaScript',
  'React',
  'Node.js',
  'CSS',
  'HTML',
  'TypeScript',
  'Databases',
  'System Design',
  'DSA',
  'General',
];

export const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];

export const QUIZ_SIZES = [5, 10, 15, 20];
export const QUIZ_TIMERS = [null, 5, 10, 15, 20];

export const QUIZ_RATINGS = [
  { id: 'knew', label: 'Knew it', desc: 'Could explain in interview', className: 'rating-knew' },
  { id: 'learning', label: 'Still learning', desc: 'Partial understanding', className: 'rating-learning' },
  { id: 'missed', label: 'Missed it', desc: 'Need to study this', className: 'rating-missed' },
];

export const RATING_LABELS = {
  knew: 'Knew it',
  learning: 'Still learning',
  missed: 'Missed it',
};

export const EMPTY_QUESTION_FORM = {
  question: '',
  answer: '',
  category: 'JavaScript',
  difficulty: 'Medium',
  tags: '',
};
