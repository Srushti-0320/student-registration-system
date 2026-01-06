const express = require('express');
const StudentController = require('../controllers/studentController');

const router = express.Router();

// POST /api/students - Create new student
router.post('/', StudentController.createStudent);

// GET /api/students - Get all students
router.get('/', StudentController.getAllStudents);

// GET /api/students/:id - Get student by ID
router.get('/:id', StudentController.getStudentById);

// PUT /api/students/:id - Update student
router.put('/:id', StudentController.updateStudent);

// DELETE /api/students/:id - Delete student
router.delete('/:id', StudentController.deleteStudent);

module.exports = router;