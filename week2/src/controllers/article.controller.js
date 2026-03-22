const articleService = require("../services/article.service");

class ArticleController {
  // GET /api/articles - Get all published articles
  async getAll(req, res) {
    try {
      const articles = await articleService.getAllPublished();
      return res.status(200).json({
        success: true,
        message: "Published articles retrieved successfully",
        data: articles,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  // GET /api/articles/:id - Get article by ID
  async getById(req, res) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid article ID",
        });
      }

      const article = await articleService.getById(id);
      return res.status(200).json({
        success: true,
        message: "Article retrieved successfully",
        data: article,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // POST /api/articles - Create a new article
  async create(req, res) {
    try {
      const { title, content, author } = req.body;
      const thumbnail = req.file ? `/uploads/${req.file.filename}` : null;

      const article = await articleService.create({
        title,
        content,
        author,
        thumbnail,
      });

      return res.status(201).json({
        success: true,
        message: "Article created successfully",
        data: article,
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // PUT /api/articles/:id - Update an article
  async update(req, res) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid article ID",
        });
      }

      const { title, content, author, published } = req.body;
      const thumbnail = req.file ? `/uploads/${req.file.filename}` : undefined;

      const article = await articleService.update(id, {
        title,
        content,
        author,
        thumbnail,
        published: published !== undefined ? published === "true" || published === true : undefined,
      });

      return res.status(200).json({
        success: true,
        message: "Article updated successfully",
        data: article,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // DELETE /api/articles/:id - Delete an article
  async delete(req, res) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid article ID",
        });
      }

      await articleService.delete(id);
      return res.status(200).json({
        success: true,
        message: "Article deleted successfully",
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // PATCH /api/articles/:id/publish - Publish an article
  async publish(req, res) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid article ID",
        });
      }

      const article = await articleService.publish(id);
      return res.status(200).json({
        success: true,
        message: "Article published successfully",
        data: article,
      });
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  // GET /api/articles/search?q=keyword - Search articles by title
  async search(req, res) {
    try {
      const { q } = req.query;
      if (!q) {
        return res.status(400).json({
          success: false,
          message: "Search query parameter 'q' is required",
        });
      }

      const articles = await articleService.searchByTitle(q);
      return res.status(200).json({
        success: true,
        message: "Search results retrieved successfully",
        data: articles,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ArticleController();
