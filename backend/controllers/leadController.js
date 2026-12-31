
const Lead = require("../models/Lead");

// CREATE LEAD
const createLead = async (req, res) => {
    try {
        const lead = await Lead.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Lead created successfully",
            lead
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET ALL LEADS
const getLeads = async (req, res) => {
    try {
        const leads = await Lead.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(leads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET LEAD BY ID
const getLeadById = async (req, res) => {
    try {
        const lead = await Lead.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.status(200).json(lead);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE LEAD
const updateLead = async (req, res) => {
    try {
        const allowedFields = [
            "name",
            "email",
            "phone",
            "source",
            "status",
            "notes"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const lead = await Lead.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            updates,
            { new: true, runValidators: true }
        );

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.status(200).json({
            message: "Lead updated successfully",
            lead
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE LEAD
const deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        res.status(200).json({
            message: "Lead deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createLead,
    getLeads,
    getLeadById,
    updateLead,
    deleteLead
};
