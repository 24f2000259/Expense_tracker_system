const Income = require("../models/Income");
exports.addIncome = async (req, res) => {
    try {
        const { source, amount } = req.body;
        const income = new Income({
            userId: req.user.id,
            source,
            amount
        });
        await income.save();
        res.status(201).json({
            message: "Income Added",
            income
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });

    }
};
exports.getIncome = async (req, res) => {
    try {
        const incomes = await Income.find({
            userId: req.user.id
        });
        res.status(200).json(incomes);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteIncome = async (req, res) => {

    try {

        await Income.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Income Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};