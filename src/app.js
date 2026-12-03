const express = require('express');
const path = require('node:path');
const pinoHttp = require('pino-http');
const tasksRouter = require('./routes/tasks');

const app = express();

app.use(pinoHttp());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/tasks', tasksRouter);

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        service: 'TaskFlow',
        uptime: process.uptime()
    });
});

module.exports = app;
