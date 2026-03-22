const express = require("express");
const path = require("path");
const articleRoutes = require("./routes/article.routes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// Routes
app.use("/api/articles", articleRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({ message: "News Article Management API" });
});

module.exports = app;
