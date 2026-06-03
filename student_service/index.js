require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

// GET - View Assignment
app.get('/viewassignment', (req, res) => {
    const assignments = [
        { id: 1, title: 'GRC Report', dueDate: '2025-06-01' },
        { id: 2, title: 'Web Development Project', dueDate: '2025-06-05' },
        { id: 3, title: 'AI Lab', dueDate: '2025-06-10' },
        { id: 4, title: 'Vulnerability Assessment', dueDate: '2025-06-15' }
    ];

    res.json({
        message: 'View Assignment Successful',
        assignments
    });
});

// PUT - Student Update Profile
app.put('/studentupdateprofile', (req, res) => {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            message: 'Name, email and age are required'
        });
    }

    res.json({
        message: 'Student Update Profile Successful',
        updatedProfile: { name, email, age }
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Student Microservice running on port ${process.env.PORT}`);
});