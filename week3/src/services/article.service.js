const articleRepository = require("../repositories/article.repository");

class ArticleService {
  // Get all published articles (for users)
  async getAllPublished() {
    return await articleRepository.findAllPublished();
  }

  // Get all articles
  async getAll() {
    return await articleRepository.findAll();
  }

  // Get article by ID
  async getById(id) {
    const article = await articleRepository.findById(id);
    if (!article) {
      throw new Error("Article not found");
    }
    return article;
  }

  // Create a new article
  async create(data) {
    // Validate required fields
    const { title, content, author } = data;
    if (!title || !content || !author) {
      throw new Error("Title, content, and author are required");
    }

    return await articleRepository.create({
      title,
      content,
      author,
      thumbnail: data.thumbnail || null,
      published: false, // default: not published
    });
  }

  // Update an article
  async update(id, data) {
    // Check if article exists
    const existing = await articleRepository.findById(id);
    if (!existing) {
      throw new Error("Article not found");
    }

    const updateData = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.content !== undefined) updateData.content = data.content;
    if (data.author !== undefined) updateData.author = data.author;
    if (data.thumbnail !== undefined) updateData.thumbnail = data.thumbnail;
    if (data.published !== undefined) updateData.published = data.published;

    return await articleRepository.update(id, updateData);
  }

  // Delete an article
  async delete(id) {
    const existing = await articleRepository.findById(id);
    if (!existing) {
      throw new Error("Article not found");
    }

    return await articleRepository.delete(id);
  }

  // Publish an article (set published to true)
  async publish(id) {
    const existing = await articleRepository.findById(id);
    if (!existing) {
      throw new Error("Article not found");
    }

    return await articleRepository.update(id, { published: true });
  }

  // Search articles by title
  async searchByTitle(title) {
    if (!title) {
      throw new Error("Search query is required");
    }
    return await articleRepository.searchByTitle(title);
  }
}

module.exports = new ArticleService();
