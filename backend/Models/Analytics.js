
const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
    {
        campaign: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Campaign",
            required: true
        },

        impressions: {
            type: Number,
            default: 0,
            min: 0
        },

        clicks: {
            type: Number,
            default: 0,
            min: 0
        },

        conversions: {
            type: Number,
            default: 0,
            min: 0
        },

        spending: {
            type: Number,
            default: 0,
            min: 0
        },

        date: {
            type: Date,
            default: Date.now
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Analytics", analyticsSchema);
