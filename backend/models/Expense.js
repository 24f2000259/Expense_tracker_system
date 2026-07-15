const mongoose = require("mongoose");
const expenseSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    amount: {
        type: Number,
        required: true,
        min: [0, "Amount cannot be negative"]
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    // IMPROVEMENT: Helps beginners track where the money is physically moving
    paymentMethod: { 
        type: String, 
        enum: ['Cash', 'UPI', 'Card', 'Net Banking'], 
        default: 'UPI' 
    },
    description: { 
        type: String, 
        maxLength: 200 
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Expense", expenseSchema);