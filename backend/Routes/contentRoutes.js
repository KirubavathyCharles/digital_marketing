
const express = require("express");
const router = express.Router();

const {
    createContent,
    getContents,
    getContentById,
    updateContent,
    deleteContent
} = require("../controllers/contentController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", createContent);
router.get("/", getContents);
router.get("/:id", getContentById);
router.put("/:id", updateContent);
router.delete("/:id", deleteContent);

module.exports = router;
