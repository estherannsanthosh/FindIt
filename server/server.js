
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const itemRoutes = require("./routes/itemRoutes");

const app = express();

app.use(express.json());

app.use("/api/items", itemRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to FindIt Backend!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "FindIt server is running!"
    });
});

const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`FindIt server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
