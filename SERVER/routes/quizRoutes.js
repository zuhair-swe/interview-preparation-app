const express = require('express');
const router = express.Router();
const {
  startQuiz,
  submitQuiz,
  getQuizHistory,
  getQuizAttempt,
} = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/start', startQuiz);
router.get('/history', getQuizHistory);
router.get('/:attemptId', getQuizAttempt);
router.post('/:attemptId/submit', submitQuiz);

module.exports = router;
