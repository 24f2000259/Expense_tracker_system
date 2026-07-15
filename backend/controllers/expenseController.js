const Expense = require('../models/Expense');

exports.getFilteredExpenses = async (req, res) => {
    try {
        const { category, startDate, endDate, keyword } = req.query;
        let filter = {
            user: req.user.id
        };
        if (category && category !== "all") {
            filter.category = category;
        }
        if (startDate || endDate) {
            filter.date = {};
            if (startDate) {
                filter.date.$gte = new Date(startDate);
            }
            if (endDate) {
                filter.date.$lte = new Date(endDate);
            }
        }
        if (keyword) {
            filter.title = {
                $regex: keyword,
                $options: "i"
            };
        }
        const expenses = await Expense.find(filter)
            .populate("category", "name") // ⭐ FIXED
            .sort({ date: -1 });

        res.json(expenses);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
exports.addExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;
        const expense = new Expense({
            user: req.user.id,
            title,
            amount: Number(amount),
            category // ObjectId comes from frontend
        });
        await expense.save();
        res.status(201).json({
            message: "Expense Added",
            expense
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
exports.getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find({
            user: req.user.id
        })
        .populate("category", "name") // ⭐ FIXED
        .sort({ date: -1 });

        res.json(expenses);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
exports.updateExpense = async (req, res) => {
    try {
        const expense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                ...req.body,
                amount: Number(req.body.amount)
            },
            { new: true }
        ).populate("category", "name"); // ⭐ ADDED

        if (!expense) {
            return res.status(404).json({ message: "Expense not found" });
        }

        res.json({
            message: "Expense Updated",
            expense
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
exports.deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!expense) {
            return res.status(404).json({ message: "Expense not found" });
        }

        res.json({
            message: "Expense Deleted"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};