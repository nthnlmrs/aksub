const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const assignRole = async (req, res) => {
  try {
    let { email, role } = req.body;
    
    // Convert to lowercase if provided
    if (role) role = role.toLowerCase();

    // From PDF: Admin dapat mengubah role seorang user menjadi writer ataupun editor.
    if (!["writer", "editor"].includes(role)) {
      return res.status(400).json({ message: "Invalid role. Only 'writer' or 'editor' allowed." });
    }

    const updatedUser = await prisma.user.update({
      where: { email },
      data: { role }
    });
    
    res.json({ message: "Role updated successfully", user: { email: updatedUser.email, role: updatedUser.role } });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

module.exports = { assignRole };
