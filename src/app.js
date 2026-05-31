const express = require('express');
const authRoutes = require('./routes/auth.routes');
const cookieParser = require('cookie-parser');

const app = express();
app.use(cookieParser());

/* post /auth/register
get /auth/login
patch /auth/update
delete /auth/delete */

app.use(express.json());

app.use("/auth", authRoutes);

module.exports = app;