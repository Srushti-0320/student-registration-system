# MySQL Setup Guide for Windows

## Quick MySQL Installation

### Option 1: MySQL Installer (Recommended)
1. Download MySQL Installer from: https://dev.mysql.com/downloads/installer/
2. Run the installer and select "Developer Default"
3. Set root password during installation
4. Start MySQL service

### Option 2: XAMPP (Easiest)
1. Download XAMPP from: https://www.apachefriends.org/
2. Install XAMPP
3. Open XAMPP Control Panel
4. Start "MySQL" service
5. No password needed (default setup)

## Quick Test
Open Command Prompt and run:
```bash
mysql -u root -p
```

## Update Database Config
Edit `config/database.js`:
```javascript
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', // Add your MySQL password (empty for XAMPP)
    database: 'student_registration'
};
```

## Start Application
```bash
npm install
npm start
```