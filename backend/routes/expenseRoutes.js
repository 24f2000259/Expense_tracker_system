const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense,
    getFilteredExpenses   
} = require("../controllers/expenseController");
router.get('/filter', authMiddleware, getFilteredExpenses);
router.post("/", authMiddleware, addExpense);
router.get("/", authMiddleware, getExpenses);
router.put("/:id", authMiddleware, updateExpense);
router.delete("/:id", authMiddleware, deleteExpense);
module.exports = router;;