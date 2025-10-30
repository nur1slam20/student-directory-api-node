const studentsService = require('../services/students.service');

function parseListQuery(query) {
  const result = { group: undefined, limit: 50, offset: 0 };
  if (query.group) result.group = String(query.group).trim();
  if (query.limit !== undefined) {
    const n = Number(query.limit);
    if (Number.isFinite(n) && n >= 1 && n <= 200) result.limit = Math.floor(n);
  }
  if (query.offset !== undefined) {
    const n = Number(query.offset);
    if (Number.isFinite(n) && n >= 0) result.offset = Math.floor(n);
  }
  return result;
}

async function listStudents(req, res, next) {
  try {
    const { group, limit, offset } = parseListQuery(req.query);
    const students = await studentsService.list({ group, limit, offset });
    res.status(200).json(students);
  } catch (err) {
    next(err);
  }
}

async function getStudent(req, res, next) {
  try {
    const id = Number(req.params.id);
    const student = await studentsService.getById(id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(student);
  } catch (err) {
    next(err);
  }
}

async function createStudent(req, res, next) {
  try {
    const created = await studentsService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

async function updateStudent(req, res, next) {
  try {
    const id = Number(req.params.id);
    const updated = await studentsService.update(id, req.body);
    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteStudent(req, res, next) {
  try {
    const id = Number(req.params.id);
    const deleted = await studentsService.remove(id);
    if (!deleted) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json({ message: 'Student deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
};


