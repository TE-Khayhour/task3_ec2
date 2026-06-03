require('dotenv').config();

const express = require('express');
const httpProxy = require('http-proxy');
const jwt = require('jsonwebtoken');

const app = express();

const proxy = httpProxy.createProxyServer();
proxy.on('error', (err, req, res) => {
    console.error('Proxy Error:', err.message);
    if (!res.headersSent) {
        res.status(502).json({ message: 'Bad Gateway: Microservice is unreachable.' });
    }
});


// =========================
// STUDENT TOKEN VALIDATION
// =========================
const verifyStudent = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Token Required'
        });
    }

    try {

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (decoded.role !== 'student') {
            return res.status(403).json({
                message: 'Access Denied - Student Only'
            });
        }

        next();

    } catch (error) {

        return res.status(401).json({
            message: 'Invalid Token'
        });

    }

};


// =========================
// TEACHER TOKEN VALIDATION
// =========================
const verifyTeacher = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: 'Token Required'
        });
    }

    try {

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        if (decoded.role !== 'teacher') {
            return res.status(403).json({
                message: 'Access Denied - Teacher Only'
            });
        }

        next();

    } catch (error) {

        return res.status(401).json({
            message: 'Invalid Token'
        });

    }

};


// =========================
// REGISTRATION MICROSERVICE
// =========================
app.use('/registration', (req, res) => {

    console.log('INSIDE API GATEWAY REGISTRATION ROUTE');

    proxy.web(req, res, {
        target: 'http://localhost:3001'  // Same EC2 ✅
    });

});


// =========================
// AUTHENTICATION MICROSERVICE
// =========================
app.use('/authentication', (req, res) => {

    console.log('INSIDE API GATEWAY AUTHENTICATION ROUTE');

    proxy.web(req, res, {
        target: 'http://localhost:3002'  // Same EC2 ✅
    });

});


// =========================
// STUDENT MICROSERVICE
// =========================
app.use('/student', verifyStudent, (req, res) => {

    console.log('INSIDE API GATEWAY STUDENT ROUTE');

    proxy.web(req, res, {
        target: 'http://172.31.42.178:3003'  // EC2 #1 Student Private IP ✅
    });

});


// =========================
// TEACHER MICROSERVICE
// =========================
app.use('/teacher', verifyTeacher, (req, res) => {

    console.log('INSIDE API GATEWAY TEACHER ROUTE');

    proxy.web(req, res, {
        target: 'http://172.31.32.133:3004'  // EC2 #2 Teacher Private IP ✅
    });

});


// =========================
// START API GATEWAY SERVER
// =========================
app.listen(process.env.PORT, () => {

    console.log(
        `API Gateway Service Running on Port ${process.env.PORT}`
    );

});