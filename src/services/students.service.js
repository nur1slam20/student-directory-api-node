const { prisma } = require('../lib/prisma');

function toDb(input) {
  const { avatar_url, ...rest } = input;
  return { ...rest, avatarUrl: avatar_url == null ? undefined : avatar_url };
}

function toApi(student) {
  if (!student) return null;
  const { avatarUrl, ...rest } = student;
  return { ...rest, avatar_url: avatarUrl ?? null };
}

async function list({ group, limit, offset }) {
  const where = {};
  if (group) where.group = group;
  const students = await prisma.student.findMany({ where, take: limit, skip: offset, orderBy: { id: 'asc' } });
  return students.map(toApi);
}

async function getById(id) {
  if (!Number.isInteger(id)) return null;
  const student = await prisma.student.findUnique({ where: { id } });
  return toApi(student);
}

async function create(data) {
  const created = await prisma.student.create({ data: toDb(data) });
  return toApi(created);
}

async function update(id, data) {
  if (!Number.isInteger(id)) return null;
  try {
    const updated = await prisma.student.update({ where: { id }, data: toDb(data) });
    return toApi(updated);
  } catch (e) {
    if (e.code === 'P2025') return null; // not found
    throw e;
  }
}

async function remove(id) {
  if (!Number.isInteger(id)) return null;
  try {
    await prisma.student.delete({ where: { id } });
    return true;
  } catch (e) {
    if (e.code === 'P2025') return null; // not found
    throw e;
  }
}

module.exports = {
  list,
  getById,
  create,
  update,
  remove,
};


