// src/routes/patients.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/patientsController');

router.post('/', ctrl.createPatient);       // Create
router.get('/', ctrl.getAllPatients);       // Read all
router.get('/:id', ctrl.getPatientById);    // Read one
router.put('/:id', ctrl.updatePatient);     // Update
router.delete('/:id', ctrl.deletePatient);  // Delete

module.exports = router;
