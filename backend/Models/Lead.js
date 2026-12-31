
const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            trim: true,
            lowercase: true
        },

        phone: {
            type: String,
            trim: true
        },

        source: {
            type: String,
            enum: ["Website", "Facebook", "Instagram", "Google", "Referral", "Other"],
            default: "Other"
        },

        status: {
            type: String,
            enum: ["New", "Contacted", "Qualified", "Converted", "Lost"],
            default: "New"
        },

        notes: {
            type: String,
            default: ""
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

module.exports = mongoose.model("Lead", leadSchema);
