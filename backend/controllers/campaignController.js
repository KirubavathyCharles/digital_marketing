
const Campaign = require("../models/Campaign");

// CREATE CAMPAIGN
const createCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Campaign created successfully",
            campaign
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL CAMPAIGNS
const getCampaigns = async (req, res) => {
    try {
        const campaigns = await Campaign.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(campaigns);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET CAMPAIGN BY ID
const getCampaignById = async (req, res) => {
    try {
        const campaign = await Campaign.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!campaign) {
            return res.status(404).json({
                message: "Campaign not found"
            });
        }

        res.status(200).json(campaign);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE CAMPAIGN
const updateCampaign = async (req, res) => {
    try {
        const allowedFields = [
            "name",
            "description",
            "platform",
            "budget",
            "startDate",
            "endDate",
            "status"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const campaign = await Campaign.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            updates,
            { new: true, runValidators: true }
        );

        if (!campaign) {
            return res.status(404).json({
                message: "Campaign not found"
            });
        }

        res.status(200).json({
            message: "Campaign updated successfully",
            campaign
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE CAMPAIGN
const deleteCampaign = async (req, res) => {
    try {
        const campaign = await Campaign.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!campaign) {
            return res.status(404).json({
                message: "Campaign not found"
            });
        }

        res.status(200).json({
            message: "Campaign deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createCampaign,
    getCampaigns,
    getCampaignById,
    updateCampaign,
    deleteCampaign
};

