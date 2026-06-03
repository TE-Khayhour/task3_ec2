require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

// POST - Add Assignment
app.post('/addassignment', (req, res) => {
    const { title, dueDate } = req.body;

    if (!title || !dueDate) {
        return res.status(400).json({
            message: 'Title and dueDate are required'
        });
    }

    res.json({
        message: 'Assignment Added Successfully',
        assignment: {
            id: Math.floor(Math.random() * 1000) + 1,
            title,
            dueDate
        }
    });
});

// GET - Search Student
app.get('/searchstudent', (req, res) => {
    const { name } = req.query;

    if (!name) {
        return res.status(400).json({
            message: 'Name query parameter is required'
        });
    }

    const students = [
        { id: 1, name: 'Alice Johnson', email: 'alice@school.com' },
        { id: 2, name: 'Bob Smith', email: 'bob@school.com' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@school.com' }
    ];

    const result = students.filter(student =>
        student.name.toLowerCase().includes(name.toLowerCase())
    );

    res.json({
        message: 'Search Student Successful',
        students: result
    });
});

// DELETE - Remove Assignment
app.delete('/removeassignment', (req, res) => {
    const { id } = req.body;

    if (!id) {
        return res.status(400).json({
            message: 'Assignment ID is required'
        });
    }

    res.json({
        message: 'Assignment Removed Successfully',
        removedAssignmentId: id
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Teacher Microservice running on port ${process.env.PORT}`);
});