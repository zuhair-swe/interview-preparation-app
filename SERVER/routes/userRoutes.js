const express = require('express');
const router = express.Router();
const { toggleFavorite, toggleComplete, getStats } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/favorites/:questionId', toggleFavorite);
router.post('/complete/:questionId', toggleComplete);
router.get('/stats', getStats);

module.exports = router;
