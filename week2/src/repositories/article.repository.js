const prisma = require("../config/prisma");

class ArticleRepository {
  // Get all published articles
  async findAllPublished() {
    return await prisma.article.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
  }

  // Get all articles (including unpublished)
  async findAll() {
    return await prisma.article.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  // Find article by ID
  async findById(id) {
    return await prisma.article.findUnique({
      where: { id },
    });
  }

  // Create a new article
  async create(data) {
    return await prisma.article.create({
      data,
    });
  }

  // Update an article
  async update(id, data) {
    return await prisma.article.update({
      where: { id },
      data,
    });
  }

  // Delete an article
  async delete(id) {
    return await prisma.article.delete({
      where: { id },
    });
  }

  // Search articles by title
  async searchByTitle(title) {
    return await prisma.article.findMany({
      where: {
        title: {
          contains: title,
          mode: "insensitive",
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }
}

module.exports = new ArticleRepository();
