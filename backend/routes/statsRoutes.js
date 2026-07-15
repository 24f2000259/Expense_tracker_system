const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Expense = require("../models/Expense");
const Income = require("../models/Income");
const authMiddleware =
    require("../middleware/authMiddleware");
router.get("/", authMiddleware, async (req, res) => {
    try {
        const expenses = await Expense.find({
            user: req.user.id
        });
        const incomes = await Income.find({
            user: req.user.id
        });
        const totalExpense = expenses.reduce(
            (total, item) =>
                total + Number(item.amount),
            0
        );
        const totalIncome = incomes.reduce(
            (total, item) =>
                total + Number(item.amount),
            0
        );
        const balance =
            totalIncome - totalExpense;

        res.json({
            totalIncome,
            totalExpense,
            balance
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.get("/category", authMiddleware, async (req, res) => {
    try {
        const stats = await Expense.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(
                        req.user.id
                    )
                }
            },
            {
                $lookup: {
                    from: "categories",
                    localField: "category",
                    foreignField: "_id",
                    as: "categoryInfo"
                }
            },
            {
                $unwind: {
                    path: "$categoryInfo",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $group: {
                    _id: "$categoryInfo.name",

                    total: {
                        $sum: "$amount"
                    }
                }
            },
            {
                $sort: {
                    total: -1
                }
            }
        ]);
        console.log("CATEGORY STATS:", stats);
        res.json(stats);
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: err.message
        });
    }
});
router.get("/monthly", authMiddleware, async (req, res) => {
    try {
        const stats = await Expense.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(
                        req.user.id
                    )
                }
            },
            {
                $group: {
                    _id: {
                        $month: "$date"
                    },

                    total: {
                        $sum: "$amount"
                    }
                }
            },
            {
                $sort: {
                    "_id": 1
                }
            }

        ]);

        res.json(stats);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });
    }
});
router.get(
    "/income-expense",
    authMiddleware,
    async (req, res) => {
        try {
            const income = await Income.aggregate([
                {
                    $match: {
                        user:
                            new mongoose.Types.ObjectId(
                                req.user.id
                            )
                    }
                },
                {
                    $group: {
                        _id: null,

                        total: {
                            $sum: "$amount"
                        }
                    }
                }
            ]);
            const expense = await Expense.aggregate([
                {
                    $match: {
                        user:
                            new mongoose.Types.ObjectId(
                                req.user.id
                            )
                    }
                },
                {
                    $group: {
                        _id: null,

                        total: {
                            $sum: "$amount"
                        }
                    }
                }
            ]);


            res.json({

                income:
                    income.length > 0
                        ? income[0].total
                        : 0,

                expense:
                    expense.length > 0
                        ? expense[0].total
                        : 0
            });

        } catch (err) {

            res.status(500).json({
                message: err.message
            });
        }
    }
);
module.exports = router;