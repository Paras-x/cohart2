const express = require('express');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const user = await userModel.create({ username, password });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.status(201).json({ message: 'User created successfully', token, user });
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const isUserExist = await userModel.findOne({ username, password });

    if (!isUserExist) {
        return res.status(401).json({ message: 'User not found' });
    }

    const isPasswordValid = password == isUserExist.password;
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid password' });
    }

    const token = jwt.sign({ id: isUserExist._id }, process.env.JWT_SECRET);
    res.status(200).json({
        message: 'User logged in successfully',
        token,
        user: isUserExist
    });
});

router.get('/user', async (req, res) => {
    const { token } = req.cookies;

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }

        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.cookie('token', token);

        res.status(200).json({ user });
    });
});

module.exports = router;



