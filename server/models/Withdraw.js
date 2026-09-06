// ===============================================
// FREEINCOM WITHDRAW MODEL
// Production Ready Withdraw Schema
// ===============================================

const mongoose = require("mongoose");

const withdrawSchema = new mongoose.Schema(
{
    // User
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },

    // Coins
    coins: {
        type: Number,
        required: true,
    },

    // USD
    usd: {
        type: Number,
        required: true,
    },

    // Payment Method
    method: {
        type: String,
        required: true,
    },

    // Wallet Address
    walletAddress: {
        type: String,
        required: true,
    },

    // Status
    status: {
        type: String,
        enum: [
            "pending",
            "approved",
            "rejected",
            "paid"
        ],
        default: "pending",
        index: true,
    },

    // Admin Note
    adminNote: {
        type: String,
        default: "",
    },

    // Paid Date
    paidAt: {
        type: Date,
        default: null,
    }

},
{
    timestamps: true,
});

module.exports = mongoose.model(
    "Withdraw",
    withdrawSchema
);