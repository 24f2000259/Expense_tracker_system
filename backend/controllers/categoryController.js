const Category =
    require("../models/Category");
exports.addCategory = async (req, res) => {
    try {
        const { name } = req.body;
        const category = new Category({
            userId: req.user.id,
            name
        });
        await category.save();
        res.status(201).json({
            message: "Category Added",
            category
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
exports.getCategories = async (req, res) => {
    try {
        const categories =
            await Category.find({
                userId: req.user.id
            });
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteCategory = async (req, res) => {
    try {
        await Category.findByIdAndDelete(
            req.params.id
        );
        res.status(200).json({
            message: "Category Deleted"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};