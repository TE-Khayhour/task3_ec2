require('dotenv').config();

const express = require('express');
const bcrypt = require('bcryptjs');

const app = express();

const DBconnect = require('./DBconnect');
const UserModel = require('./person_schema');

app.use(express.json());

// Connect to MongoDB
DBconnect();

// Generate Unique ID
function uniqueid(min, max) {
    return Math.floor(
        Math.random() * (max - min + 1) + min
    );
}

// Registration API
app.post('/reg', async (req, res) => {

    console.log('REGISTRATION API EXECUTED');

    try {

        const hashedPassword = await bcrypt.hash(
            req.body.password,
            10
        );

        const userobj = new UserModel({
            id: uniqueid(1000, 9999),
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
            mobile: req.body.mobile,
            role: req.body.role
        });

        await userobj.save();

        res.status(200).json({
            message: 'USER REGISTERED SUCCESSFULLY IN MONGODB DATABASE'
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

app.listen(process.env.PORT, () => {
    console.log(
        `Registration Service Running on Port ${process.env.PORT}`
    );
});