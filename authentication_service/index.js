require('dotenv').config();

const express = require('express');
const app = express();

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;

const UserModel = require('./person_schema');
const dbconnect = require('./dbconnect');

dbconnect();

// LOGIN API
app.post('/login', async (req, res) => {

    console.log('LOGIN API EXECUTED');

    try {

        const user = await UserModel.findOne({
            email: req.body.email,
            role: req.body.role
        });

        if (!user) {
            return res.status(400).send(
                'Invalid Credentials - User Not Found'
            );
        }

        const isPasswordValid = await bcrypt.compare(
            req.body.password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).send(
                'Invalid Credentials - Wrong Password'
            );
        }

        const token = jwt.sign(
            {
                email: user.email,
                role: user.role
            },
            JWT_SECRET,
            {
                expiresIn: '24h'
            }
        );

        res.status(200).json({
            message: 'Login Successful',
            token
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

app.listen(process.env.PORT, () => {
    console.log(
        `Authentication Service Running on Port ${process.env.PORT}`
    );
});