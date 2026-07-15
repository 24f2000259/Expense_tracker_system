const express = require("express");
const router = express.Router();
const Income = require("../models/Income");
const authMiddleware =
    require("../middleware/authMiddleware");
router.post(
    "/",
    authMiddleware,
    async (req, res) => {
        try {
            const { source, amount } = req.body;
            const income = new Income({
                user: req.user.id,
                source,
                amount,
            });
            await income.save();
            res.status(201).json({
                message: "Income Added",
                income,
            });
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    }
);

router.get(
    "/",
    authMiddleware,
    async (req, res) => {
        try {
            const incomes =
                await Income.find({
                    user: req.user.id,
                }).sort({ date: -1 });
            res.json(incomes);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    }
);
router.delete(
    "/:id",
    authMiddleware,
    async (req, res) => {
        try {
            const income =
                await Income.findOne({
                    _id: req.params.id,
                    user: req.user.id,
                });
            if (!income) {
                return res.status(404).json({
                    message: "Income Not Found",
                });
            }

            await income.deleteOne();

            res.json({
                message: "Income Deleted",
            });

        } catch (error) {

            res.status(500).json({
                message: error.message,
            });

        }
    }
);

module.exports = router;