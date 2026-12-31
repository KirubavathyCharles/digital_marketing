const express = require("express");
const router = express.Router();

const {
    createAnalytics,
    getAnalytics,
    getAnalyticsById,
    updateAnalytics,
    deleteAnalytics
} = require("../controllers/analyticsController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.post("/", createAnalytics);
router.get("/", getAnalytics);
router.get("/:id", getAnalyticsById);
router.put("/:id", updateAnalytics);
router.delete("/:id", deleteAnalytics);

module.exports = router;
