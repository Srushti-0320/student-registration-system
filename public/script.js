// Global variables
let editingStudentId = null;
const API_BASE_URL = '/api/students';

// DOM elements
const studentForm = document.getElementById('studentForm');
const messageDiv = document.getElementById('message');
const studentsTableBody = document.getElementById('studentsTableBody');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    studentForm.addEventListener('submit', handleFormSubmit);
    cancelBtn.addEventListener('click', resetForm);
    
    // Phone number validation
    document.getElementById('phone').addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
    });
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        return;
    }
    
    const formData = new FormData(studentForm);
    const studentData = Object.fromEntries(formData.entries());
    
    try {
        let response;
        if (editingStudentId) {
            // Update existing student
            response = await fetch(`${API_BASE_URL}/${editingStudentId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData)
            });
        } else {
            // Create new student
            response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData)
            });
        }
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(result.message, 'success');
            resetForm();
            loadStudents();
        } else {
            showMessage(result.message, 'error');
        }
    } catch (error) {
        showMessage('An error occurred. Please try again.', 'error');
        console.error('Error:', error);
    }
}

// Form validation
function validateForm() {
    const requiredFields = ['fullName', 'email', 'phone', 'gender', 'dateOfBirth', 'branch', 'year', 'semester', 'collegeName', 'password'];
    let isValid = true;
    
    requiredFields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (!field.value.trim()) {
            field.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    // Email validation
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.style.borderColor = '#e74c3c';
        showMessage('Please enter a valid email address', 'error');
        isValid = false;
    }
    
    // Phone validation
    const phone = document.getElementById('phone');
    if (phone.value.length !== 10) {
        phone.style.borderColor = '#e74c3c';
        showMessage('Phone number must be 10 digits', 'error');
        isValid = false;
    }
    
    // Password validation
    const password = document.getElementById('password');
    if (password.value.length < 6) {
        password.style.borderColor = '#e74c3c';
        showMessage('Password must be at least 6 characters long', 'error');
        isValid = false;
    }
    
    if (!isValid) {
        showMessage('Please fill all required fields correctly', 'error');
    }
    
    return isValid;
}

// Load all students
async function loadStudents() {
    try {
        const response = await fetch(API_BASE_URL);
        const result = await response.json();
        
        if (result.success) {
            displayStudents(result.data);
        } else {
            showMessage('Error loading students', 'error');
        }
    } catch (error) {
        showMessage('Error loading students', 'error');
        console.error('Error:', error);
    }
}

// Display students in table
function displayStudents(students) {
    if (students.length === 0) {
        studentsTableBody.innerHTML = '<tr><td colspan="8" class="no-data">No students registered yet</td></tr>';
        return;
    }
    
    studentsTableBody.innerHTML = students.map(student => `
        <tr>
            <td>${student.studentId}</td>
            <td>${student.fullName}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.branch}</td>
            <td>${student.year}</td>
            <td>${student.collegeName}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editStudent('${student.studentId}')">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteStudent('${student.studentId}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Edit student
async function editStudent(studentId) {
    try {
        const response = await fetch(`${API_BASE_URL}/${studentId}`);
        const result = await response.json();
        
        if (result.success) {
            const student = result.data;
            
            // Populate form with student data
            document.getElementById('fullName').value = student.fullName;
            document.getElementById('email').value = student.email;
            document.getElementById('phone').value = student.phone;
            document.getElementById('gender').value = student.gender;
            document.getElementById('dateOfBirth').value = student.dateOfBirth;
            document.getElementById('branch').value = student.branch;
            document.getElementById('year').value = student.year;
            document.getElementById('semester').value = student.semester;
            document.getElementById('collegeName').value = student.collegeName;
            document.getElementById('password').value = ''; // Don't populate password
            
            // Update form UI
            editingStudentId = studentId;
            formTitle.textContent = 'Edit Student';
            submitBtn.textContent = 'Update Student';
            cancelBtn.style.display = 'inline-block';
            
            // Scroll to form
            document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
        } else {
            showMessage('Error loading student data', 'error');
        }
    } catch (error) {
        showMessage('Error loading student data', 'error');
        console.error('Error:', error);
    }
}

// Delete student
async function deleteStudent(studentId) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${studentId}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(result.message, 'success');
            loadStudents();
        } else {
            showMessage(result.message, 'error');
        }
    } catch (error) {
        showMessage('Error deleting student', 'error');
        console.error('Error:', error);
    }
}

// Reset form
function resetForm() {
    studentForm.reset();
    editingStudentId = null;
    formTitle.textContent = 'Register New Student';
    submitBtn.textContent = 'Register Student';
    cancelBtn.style.display = 'none';
    
    // Reset field borders
    const fields = studentForm.querySelectorAll('input, select');
    fields.forEach(field => {
        field.style.borderColor = '#ddd';
    });
    
    hideMessage();
}

// Show message
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    // Auto hide after 5 seconds
    setTimeout(hideMessage, 5000);
}

// Hide message
function hideMessage() {
    messageDiv.style.display = 'none';
}