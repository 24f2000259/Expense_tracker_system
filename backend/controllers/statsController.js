const Expense = require('../models/Expense');
const Income = require('../models/Income');
exports.getCategoryStats = async (req, res) => {
    try {
        const stats = await Expense.aggregate([
            { $match: { user: req.user.id } },
            {
                $lookup: {
                    from: "categories", // ⚠️ must match MongoDB collection name
                    localField: "category",
                    foreignField: "_id",
                    as: "categoryData"
                }
            },
            {
                $unwind: {
                    path: "$categoryData",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $group: {
                    _id: {
                        $ifNull: ["$categoryData.name", "No Category"]
                    },
                    total: { $sum: "$amount" }
                }
            },
            { $sort: { total: -1 } }
        ]);
        res.json(stats);
    } catch (err) {
        console.error("Category Stats Error:", err);
        res.status(500).json({ message: err.message });
    }
};
exports.getMonthlyStats = async (req, res) => {
    try {
        const stats = await Expense.aggregate([
            { $match: { user: req.user.id } },
            {
                $group: {
                    _id: { $month: "$date" },
                    total: { $sum: "$amount" }
                }
            },
            { $sort: { "_id": 1 } }
        ]);
        res.json(stats);
    } catch (err) {
        console.error("Monthly Stats Error:", err);
        res.status(500).json({ message: err.message });
    }
};
exports.getIncomeExpenseStats = async (req, res) => {
    try {
        const income = await Income.aggregate([
            { $match: { user: req.user.id } },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" }
                }
            }
        ]);
        const expense = await Expense.aggregate([
            { $match: { user: req.user.id } },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" }
                }
            }
        ]);
        res.json({
            income: income.length > 0 ? income[0].total : 0,
            expense: expense.length > 0 ? expense[0].total : 0
        });

    } catch (err) {
        console.error("Income vs Expense Error:", err);
        res.status(500).json({ message: err.message });
    }
};