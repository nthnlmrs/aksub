const express = require("express");
const router = express.Router();
const articleController = require("../controllers/article.controller");
const upload = require("../config/multer");
const { authenticate, authorize } = require("../middleware/auth.middleware");

// Search articles by title (must be before /:id to avoid conflict)
router.get("/search", articleController.search);

// Get all published articles
router.get("/", articleController.getAll);

// Get article by ID
router.get("/:id", articleController.getById);

// Create a new article (with optional thumbnail upload)
router.post("/", authenticate, authorize(["writer", "admin"]), upload.single("thumbnail"), articleController.create);

// Update an article (with optional thumbnail upload)
router.put("/:id", authenticate, authorize(["writer", "admin"]), upload.single("thumbnail"), articleController.update);

// Delete an article
router.delete("/:id", authenticate, authorize(["writer", "editor", "admin"]), articleController.delete);

// Publish an article
router.patch("/:id/publish", authenticate, authorize(["editor"]), articleController.publish);

module.exports = router;
