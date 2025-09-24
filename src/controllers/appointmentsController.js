// src/controllers/appointmentsController.js
const pool = require('../db');

exports.createAppointment = async (req, res) => {
  const { patient_id, doctor_id, appointment_datetime, reason } = req.body;
  if (!patient_id || !doctor_id || !appointment_datetime) {
    return res.status(400).json({ error: 'patient_id, doctor_id and appointment_datetime are required' });
  }

  try {
    // Ensure patient exists
    const [p] = await pool.query('SELECT id FROM patients WHERE id = ?', [patient_id]);
    if (p.length === 0) return res.status(404).json({ error: 'Patient not found' });

    // Ensure doctor exists
    const [d] = await pool.query('SELECT id FROM doctors WHERE id = ?', [doctor_id]);
    if (d.length === 0) return res.status(404).json({ error: 'Doctor not found' });

    // Insert appointment (unique constraint will prevent double-booking)
    const [result] = await pool.query(
      `INSERT INTO appointments (patient_id, doctor_id, appointment_datetime, reason)
       VALUES (?, ?, ?, ?)`,
      [patient_id, doctor_id, appointment_datetime, reason || null]
    );

    const [rows] = await pool.query(
      `SELECT a.*, p.first_name AS patient_first, p.last_name AS patient_last,
              d.first_name AS doctor_first, d.last_name AS doctor_last
       FROM appointments a
       JOIN patients p ON a.patient_id = p.id
       JOIN doctors d ON a.doctor_id = d.id
       WHERE a.id = ?`,
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Doctor already booked at that datetime' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.getAllAppointments = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.*, p.first_name AS patient_first, p.last_name AS patient_last,
              d.first_name AS doctor_first, d.last_name AS doctor_last
       FROM appointments a
       JOIN patients p ON a.patient_id = p.id
       JOIN doctors d ON a.doctor_id = d.id
       ORDER BY a.appointment_datetime DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.getAppointmentById = async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await pool.query(
      `SELECT a.*, p.first_name AS patient_first, p.last_name AS patient_last,
              d.first_name AS doctor_first, d.last_name AS doctor_last
       FROM appointments a
       JOIN patients p ON a.patient_id = p.id
       JOIN doctors d ON a.doctor_id = d.id
       WHERE a.id = ?`,
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Appointment not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.updateAppointment = async (req, res) => {
  const id = req.params.id;
  const { appointment_datetime, reason, status, doctor_id, patient_id } = req.body;

  try {
    // If changing doctor_id or patient_id, ensure they exist
    if (doctor_id) {
      const [d] = await pool.query('SELECT id FROM doctors WHERE id = ?', [doctor_id]);
      if (d.length === 0) return res.status(404).json({ error: 'Doctor not found' });
    }
    if (patient_id) {
      const [p] = await pool.query('SELECT id FROM patients WHERE id = ?', [patient_id]);
      if (p.length === 0) return res.status(404).json({ error: 'Patient not found' });
    }

    const [result] = await pool.query(
      `UPDATE appointments
       SET appointment_datetime = COALESCE(?, appointment_datetime),
           reason = COALESCE(?, reason),
           status = COALESCE(?, status),
           doctor_id = COALESCE(?, doctor_id),
           patient_id = COALESCE(?, patient_id)
       WHERE id = ?`,
      [appointment_datetime, reason, status, doctor_id, patient_id, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ error: 'Appointment not found' });

    const [rows] = await pool.query('SELECT * FROM appointments WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Doctor already booked at that datetime' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.deleteAppointment = async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await pool.query('DELETE FROM appointments WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Appointment not found' });
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};
