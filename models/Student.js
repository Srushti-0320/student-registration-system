const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataFile = path.join(__dirname, '../data/students.json');

class Student {
    static generateStudentId() {
        const timestamp = Date.now().toString();
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `STU${timestamp.slice(-6)}${random}`;
    }

    static getAllStudents() {
        try {
            const data = fs.readFileSync(dataFile, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    static saveStudents(students) {
        fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));
    }

    static async createStudent(studentData) {
        const students = this.getAllStudents();
        
        const existingStudent = students.find(s => s.email === studentData.email);
        if (existingStudent) {
            throw new Error('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(studentData.password, 10);

        const newStudent = {
            studentId: this.generateStudentId(),
            fullName: studentData.fullName,
            email: studentData.email,
            phone: studentData.phone,
            gender: studentData.gender,
            dateOfBirth: studentData.dateOfBirth,
            branch: studentData.branch,
            year: studentData.year,
            semester: studentData.semester,
            collegeName: studentData.collegeName,
            password: hashedPassword,
            createdAt: new Date().toISOString()
        };

        students.push(newStudent);
        this.saveStudents(students);
        
        const { password, ...studentWithoutPassword } = newStudent;
        return studentWithoutPassword;
    }

    static getStudentById(studentId) {
        const students = this.getAllStudents();
        const student = students.find(s => s.studentId === studentId);
        if (student) {
            const { password, ...studentWithoutPassword } = student;
            return studentWithoutPassword;
        }
        return null;
    }

    static async updateStudent(studentId, updateData) {
        const students = this.getAllStudents();
        const index = students.findIndex(s => s.studentId === studentId);
        
        if (index === -1) {
            throw new Error('Student not found');
        }

        if (updateData.email) {
            const existingStudent = students.find(s => s.email === updateData.email && s.studentId !== studentId);
            if (existingStudent) {
                throw new Error('Email already registered');
            }
        }

        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }

        students[index] = { ...students[index], ...updateData };
        this.saveStudents(students);
        
        const { password, ...studentWithoutPassword } = students[index];
        return studentWithoutPassword;
    }

    static deleteStudent(studentId) {
        const students = this.getAllStudents();
        const filteredStudents = students.filter(s => s.studentId !== studentId);
        
        if (students.length === filteredStudents.length) {
            throw new Error('Student not found');
        }

        this.saveStudents(filteredStudents);
        return true;
    }

    static getAllStudentsWithoutPasswords() {
        const students = this.getAllStudents();
        return students.map(student => {
            const { password, ...studentWithoutPassword } = student;
            return studentWithoutPassword;
        });
    }
}

module.exports = Student;