const Saving = require("../models/Saving");
const addSaving = async (req, res) => {
    try {
        const { amount, month } = req.body;
        const saving = await Saving.create({
            user: req.user.id,
            amount,
            month
        });
        res.status(201).json(saving);
    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};
const getSavings = async (req, res) => {
    try {
        const savings = await Saving.find({
            user: req.user.id
        });
        res.json(savings);
    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};

const updateSaving = async (req, res) => {
    try {
        const saving = await Saving.findById(
            req.params.id
        );
        if (!saving) {
            return res.status(404).json({
                message: "Saving not found"
            });

        }
        saving.amount = req.body.amount;
        await saving.save();
        res.json(saving);
    } catch (error) {
        res.status(500).json({
            message: "Server Error"
        });
    }
};
module.exports = {
    addSaving,
    getSavings,
    updateSaving

};