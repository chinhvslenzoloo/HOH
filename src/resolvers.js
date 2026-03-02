const { prisma } = require("./lib/prisma.js");

const resolvers = {
  users: async () => await prisma.user.findMany(),
  user: async ({ id }) => await prisma.user.findUnique({ where: { id } }),
  createUser: async ({ name, email }) =>
    await prisma.user.create({ data: { name, email } }),
  updateUser: async ({ id, name, email }) =>
    await prisma.user.update({ where: { id }, data: { name, email } }),
  deleteUser: async ({ id }) => await prisma.user.delete({ where: { id } }),
};

module.exports = resolvers;
