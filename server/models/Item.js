
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    itemName: {
        type: String,
        required: true,
        trim: true
    },

    type: {
        type: String,
        enum: ["Lost", "Found"],
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    date: {
        type: Date
    },

    contactName: {
        type: String,
        required: true
    },

    contactInfo: {
        type: String,
        required: true
    },

    imageUrl: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Item", itemSchema);
