const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { setBudget, getBudgetStatus } = require('../controllers/budgetController');
router.post('/set', authMiddleware, setBudget);
router.get('/status', authMiddleware, getBudgetStatus);
module.exports = router;