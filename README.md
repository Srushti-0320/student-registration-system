# Student Registration System

A complete web application for managing Engineering student registrations with CRUD operations, form validation, and secure password handling.

## Features

### Frontend
- Clean and responsive HTML/CSS/JavaScript interface
- Form validation (required fields, email format, phone number length)
- Real-time student data display in table format
- Edit and Delete functionality
- Success/Error message notifications

### Backend
- Node.js with Express framework
- RESTful API endpoints
- MVC architecture (Models, Views, Controllers)
- Password hashing with bcryptjs
- Duplicate email prevention
- JSON file-based data storage

### Student Registration Fields
- Student ID (auto-generated)
- Full Name
- Email
- Phone Number (10 digits)
- Gender
- Date of Birth
- Engineering Branch (CSE, ECE, ME, CE, EE, AI & DS)
- Year of Study (1st, 2nd, 3rd, 4th)
- Semester (1-8)
- College Name
- Password (hashed)

## Project Structure

```
student-registration-system/
├── server.js                 # Main server file
├── package.json              # Dependencies and scripts
├── config/
│   └── database.js          # MySQL database configuration
├── controllers/
│   └── studentController.js  # Business logic
├── models/
│   └── Student.js           # Data model and operations
├── routes/
│   └── studentRoutes.js     # API routes
└── public/
    ├── index.html           # Frontend HTML
    ├── styles.css           # CSS styling
    └── script.js            # Frontend JavaScript
```

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)
- MySQL Server (version 5.7 or higher)

### MySQL Setup
1. **Install MySQL Server** if not already installed
2. **Start MySQL service**
3. **Update database credentials** in `config/database.js`:
   ```javascript
   const dbConfig = {
       host: 'localhost',
       user: 'root',
       password: 'your_mysql_password', // Add your MySQL password
       database: 'student_registration'
   };
   ```

### Installation Steps

1. **Open Terminal in VS Code**
   - Press `Ctrl + ` (backtick) to open terminal
   - Navigate to the project directory:
     ```bash
     cd "c:\Users\SRUSHTI\Desktop\Project"
     ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Open your browser and go to: `http://localhost:3000`
   - The application will automatically create the database and table

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/students` | Create new student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Usage

1. **Register New Student**
   - Fill out the registration form
   - All fields marked with * are required
   - Email must be unique
   - Phone number must be 10 digits
   - Password must be at least 6 characters

2. **View Students**
   - All registered students appear in the table below the form
   - Student passwords are not displayed for security

3. **Edit Student**
   - Click "Edit" button next to any student
   - Form will populate with existing data
   - Make changes and click "Update Student"

4. **Delete Student**
   - Click "Delete" button next to any student
   - Confirm deletion in the popup dialog

## Security Features

- Password hashing using bcryptjs
- Duplicate email prevention
- Input validation on both frontend and backend
- SQL injection prevention (using JSON storage)

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MySQL with mysql2 driver
- **Security**: bcryptjs for password hashing
- **Architecture**: MVC (Model-View-Controller)

## Troubleshooting

1. **Port 3000 already in use**
   - Change the PORT in server.js or kill the process using port 3000

2. **Module not found errors**
   - Run `npm install` to install all dependencies

3. **Permission errors**
   - Make sure you have write permissions in the project directory

4. **Browser not loading**
   - Check if the server is running
   - Verify the URL is `http://localhost:3000`

## Development Notes

- The application uses MySQL database for data persistence
- Database and table are automatically created on first run
- All student data is stored in MySQL `students` table
- Passwords are hashed and never stored in plain text
- The application is responsive and works on mobile devices
- Connection pooling is used for better performance