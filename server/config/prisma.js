const { PrismaClient, Status } = require("../generated/prisma");
const prisma = new PrismaClient();

module.exports = {
  prisma,
  Status,
};
