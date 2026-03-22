try {
  const { PrismaClient } = require("@prisma/client");
  const prisma = new PrismaClient();
  prisma.$connect().catch(err => require('fs').writeFileSync('err.txt', String(err.stack)));
} catch (err) {
  require('fs').writeFileSync('err.txt', String(err.stack));
}
