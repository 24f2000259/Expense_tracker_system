const express = require("express");
const router = express.Router();
const Category =
    require("../models/Category");
const authMiddleware =
    require("../middleware/authMiddleware");
router.post(
    "/",
    authMiddleware,
    async (req, res) => {
        try {
            const { name } = req.body;
            const category =
                new Category({
                    user: req.user.id,
                    name,
                });
            await category.save();
            res.status(201).json({
                message: "Category Added",
                category,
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

            const categories =
                await Category.find({
                    user: req.user.id,
                });

            res.json(categories);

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
            await Category.findOneAndDelete({
                _id: req.params.id,
                user: req.user.id
            });
            res.json({
                message:
                    "Category Deleted"
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message
            });
        }
    }
);
module.exports = router;