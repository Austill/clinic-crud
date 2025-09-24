// src/controllers/patientsController.js
const pool = require('../db');

exports.createPatient = async (req, res) => {
  const { first_name, last_name, dob, email, phone } = req.body;
  try {
    const [result] = await pool.query(
      `INSERT INTO patients (first_name, last_name, dob, email, phone)
       VALUES (?, ?, ?, ?, ?)`,
      [first_name, last_name, dob || null, email || null, phone || null]
    );
    const [rows] = await pool.query('SELECT * FROM patients WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already exists' });
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.getAllPatients = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM patients ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.getPatientById = async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await pool.query('SELECT * FROM patients WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Patient not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.updatePatient = async (req, res) => {
  const id = req.params.id;
  const { first_name, last_name, dob, email, phone } = req.body;
  try {
    const [result] = await pool.query(
      `UPDATE patients SET first_name=?, last_name=?, dob=?, email=?, phone=? WHERE id=?`,
      [first_name, last_name, dob || null, email || null, phone || null, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Patient not found' });
    const [rows] = await pool.query('SELECT * FROM patients WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already exists' });
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};

exports.deletePatient = async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await pool.query('DELETE FROM patients WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Patient not found' });
    res.json({ message: 'Patient deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
};
