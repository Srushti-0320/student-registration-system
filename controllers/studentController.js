const Student = require('../models/Student');

class StudentController {
    // Create new student
    static async createStudent(req, res) {
        try {
            const student = await Student.createStudent(req.body);
            res.status(201).json({
                success: true,
                message: 'Student registered successfully',
                data: student
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }

    // Get all students
    static getAllStudents(req, res) {
        try {
            const students = Student.getAllStudentsWithoutPasswords();
            res.json({
                success: true,
                data: students
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching students'
            });
        }
    }

    // Get student by ID
    static getStudentById(req, res) {
        try {
            const student = Student.getStudentById(req.params.id);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    message: 'Student not found'
                });
            }
            res.json({
                success: true,
                data: student
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Error fetching student'
            });
        }
    }

    // Update student
    static async updateStudent(req, res) {
        try {
            const student = await Student.updateStudent(req.params.id, req.body);
            res.json({
                success: true,
                message: 'Student updated successfully',
                data: student
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }

    // Delete student
    static deleteStudent(req, res) {
        try {
            Student.deleteStudent(req.params.id);
            res.json({
                success: true,
                message: 'Student deleted successfully'
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = StudentController;