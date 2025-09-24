// src/app.js
require('dotenv').config();
const express = require('express');
const app = express();

const patientsRouter = require('./routes/patients');
const appointmentsRouter = require('./routes/appointments');

app.use(express.json());
app.use('/api/patients', patientsRouter);
app.use('/api/appointments', appointmentsRouter);

app.get('/', (req, res) => res.send('Clinic CRUD API'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
