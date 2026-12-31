
const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        platform: {
            type: String,
            enum: ["Google Ads", "Facebook", "Instagram", "LinkedIn", "Other"],
            default: "Other"
        },

        budget: {
            type: Number,
            required: true,
            min: 0
        },

        startDate: {
            type: Date
        },

        endDate: {
            type: Date
        },

        status: {
            type: String,
            enum: ["Draft", "Active", "Paused", "Completed"],
            default: "Draft"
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

module.exports = mongoose.model("Campaign", campaignSchema);
