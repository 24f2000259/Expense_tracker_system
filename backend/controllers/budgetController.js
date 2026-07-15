const Budget = require('../models/Budget');
const Expense = require('../models/Expense');
exports.setBudget = async (req, res) => {
    try {
        const { month, year, amount } = req.body;
        let budget = await Budget.findOne({
            user: req.user.id,
            month,
            year
        });
        if (budget) {
            budget.amount = amount;
            await budget.save();
        } else {
            budget = await Budget.create({
                user: req.user.id,
                month,
                year,
                amount
            });
        }
        res.json(budget);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getBudgetStatus = async (req, res) => {
    try {
        const { month, year } = req.query;
        const budget = await Budget.findOne({
            user: req.user.id,
            month,
            year
        });
        const start = new Date(year, month, 1);
        const end = new Date(year, month + 1, 0);

        const expenses = await Expense.find({
            user: req.user.id,
            date: { $gte: start, $lte: end }
        });
        const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
        res.json({
            budget: budget ? budget.amount : 0,
            spent: totalSpent,
            remaining: (budget ? budget.amount : 0) - totalSpent,
            exceeded: totalSpent > (budget ? budget.amount : 0)
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};