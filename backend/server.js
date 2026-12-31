
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true
}));

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Digital Marketing Backend Running Successfully!");
});

// Import Routes
const authRoutes = require("./Routes/authRoutes");
const campaignRoutes = require("./Routes/campaignRoutes");
const leadRoutes = require("./Routes/leadRoutes");
const contentRoutes = require("./Routes/contentRoutes");
const analyticsRoutes = require("./Routes/analyticsRoutes");

// Use Routes
app.use("/api/auth", authRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/analytics", analyticsRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
