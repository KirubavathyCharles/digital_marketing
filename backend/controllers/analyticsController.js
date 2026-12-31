
const Analytics = require("../models/Analytics");
const Campaign = require("../models/Campaign");

// CREATE ANALYTICS
const createAnalytics = async (req, res) => {
    try {
        const {
            campaign,
            impressions,
            clicks,
            conversions,
            spending,
            date
        } = req.body;

        const campaignExists = await Campaign.findOne({
            _id: campaign,
            createdBy: req.user.id
        });

        if (!campaignExists) {
            return res.status(404).json({
                message: "Campaign not found"
            });
        }

        const analytics = await Analytics.create({
            campaign,
            impressions,
            clicks,
            conversions,
            spending,
            date,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Analytics created successfully",
            analytics
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET ALL ANALYTICS
const getAnalytics = async (req, res) => {
    try {
        const analytics = await Analytics.find({
            createdBy: req.user.id
        })
        .populate("campaign", "name platform")
        .sort({ date: -1 });

        res.status(200).json(analytics);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ANALYTICS BY ID
const getAnalyticsById = async (req, res) => {
    try {
        const analytics = await Analytics.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        }).populate("campaign", "name platform");

        if (!analytics) {
            return res.status(404).json({
                message: "Analytics not found"
            });
        }

        res.status(200).json(analytics);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE ANALYTICS
const updateAnalytics = async (req, res) => {
    try {
        const allowedFields = [
            "impressions",
            "clicks",
            "conversions",
            "spending",
            "date"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const analytics = await Analytics.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            updates,
            { new: true, runValidators: true }
        );

        if (!analytics) {
            return res.status(404).json({
                message: "Analytics not found"
            });
        }

        res.status(200).json({
            message: "Analytics updated successfully",
            analytics
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE ANALYTICS
const deleteAnalytics = async (req, res) => {
    try {
        const analytics = await Analytics.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!analytics) {
            return res.status(404).json({
                message: "Analytics not found"
            });
        }

        res.status(200).json({
            message: "Analytics deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createAnalytics,
    getAnalytics,
    getAnalyticsById,
    updateAnalytics,
    deleteAnalytics
};
