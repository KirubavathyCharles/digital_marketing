
const Content = require("../models/Content");

// CREATE CONTENT
const createContent = async (req, res) => {
    try {
        const content = await Content.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Content created successfully",
            content
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// GET ALL CONTENT
const getContents = async (req, res) => {
    try {
        const contents = await Content.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(contents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET CONTENT BY ID
const getContentById = async (req, res) => {
    try {
        const content = await Content.findOne({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!content) {
            return res.status(404).json({
                message: "Content not found"
            });
        }

        res.status(200).json(content);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE CONTENT
const updateContent = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "contentType",
            "platform",
            "status",
            "publishDate"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const content = await Content.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            updates,
            { new: true, runValidators: true }
        );

        if (!content) {
            return res.status(404).json({
                message: "Content not found"
            });
        }

        res.status(200).json({
            message: "Content updated successfully",
            content
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE CONTENT
const deleteContent = async (req, res) => {
    try {
        const content = await Content.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!content) {
            return res.status(404).json({
                message: "Content not found"
            });
        }

        res.status(200).json({
            message: "Content deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createContent,
    getContents,
    getContentById,
    updateContent,
    deleteContent
};
