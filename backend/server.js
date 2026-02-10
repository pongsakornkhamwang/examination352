require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Logging Middleware
app.use((req, res, next) => {
    const logMessage = `${new Date().toISOString()} - ${req.method} ${req.originalUrl}\n`;
    console.log(logMessage.trim());

    // Append to log file
    fs.appendFile(path.join(__dirname, 'logs', 'access.log'), logMessage, (err) => {
        if (err) console.error('Failed to write to log file:', err);
    });

    next();
});

// Routes
app.get('/api/demo', (req, res) => {
    res.json({ message: 'Hello from backend', timestamp: new Date() });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    const errorMessage = `${new Date().toISOString()} - ERROR: ${err.message}\nStack: ${err.stack}\n`;

    fs.appendFile(path.join(__dirname, 'logs', 'error.log'), errorMessage, (writeErr) => {
        if (writeErr) console.error('Failed to write to error log:', writeErr);
    });

    res.status(500).json({ error: 'Something went wrong!' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
