// Temporary fallback to JSON storage until MySQL is running
const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../data/students.json');
const dataDir = path.dirname(dataFile);

if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([]));
}

function initializeDatabase() {
    console.log('✅ Using JSON storage (MySQL not available)');
    return Promise.resolve();
}

module.exports = { initializeDatabase };