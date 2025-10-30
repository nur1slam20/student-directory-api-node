const express = require('express');
const { listStudents, getStudent, createStudent, updateStudent, deleteStudent } = require('../controllers/students.controller');
const { validate } = require('../middlewares/validate');
const { createStudentSchema, updateStudentSchema } = require('../schemas/student.schema');

const router = express.Router();

router.get('/', listStudents);
router.get('/:id', getStudent);
router.post('/', validate(createStudentSchema), createStudent);
router.put('/:id', validate(updateStudentSchema), updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;


