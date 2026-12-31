
const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        contentType: {
            type: String,
            enum: ["Blog", "Social Media", "Email", "Video", "Other"],
            default: "Other"
        },

        platform: {
            type: String,
            enum: ["Facebook", "Instagram", "LinkedIn", "YouTube", "Website", "Other"],
            default: "Other"
        },

        status: {
            type: String,
            enum: ["Draft", "Scheduled", "Published"],
            default: "Draft"
        },

        publishDate: {
            type: Date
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

module.exports = mongoose.model("Content", contentSchema);
