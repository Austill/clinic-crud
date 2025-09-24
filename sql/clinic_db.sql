-- clinic_db.sql
DROP DATABASE IF EXISTS clinic_db;
CREATE DATABASE IF NOT EXISTS clinic_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE clinic_db;

-- Specialties (Many-to-Many with doctors)
CREATE TABLE specialties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- Doctors
CREATE TABLE doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Patients
CREATE TABLE patients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  dob DATE,
  email VARCHAR(100) UNIQUE,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Many-to-many link table: doctors <-> specialties
CREATE TABLE doctor_specialties (
  doctor_id INT NOT NULL,
  specialty_id INT NOT NULL,
  PRIMARY KEY (doctor_id, specialty_id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE,
  FOREIGN KEY (specialty_id) REFERENCES specialties(id) ON DELETE CASCADE
);

-- Appointments (links a patient to a doctor)
CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  appointment_datetime DATETIME NOT NULL,
  reason VARCHAR(255),
  status ENUM('scheduled','completed','cancelled') NOT NULL DEFAULT 'scheduled',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE RESTRICT,
  CONSTRAINT uniq_doctor_slot UNIQUE (doctor_id, appointment_datetime)
);

-- Example seed data (optional, helpful for manual testing)
INSERT INTO specialties (name) VALUES ('General Practice'), ('Cardiology'), ('Dermatology');

INSERT INTO doctors (first_name, last_name, email, phone) VALUES
('Alice','Mwangi','alice.mwangi@example.com','+254700000001'),
('Brian','Kimani','brian.kimani@example.com','+254700000002');

INSERT INTO doctor_specialties (doctor_id, specialty_id) VALUES (1,1), (2,2);

INSERT INTO patients (first_name, last_name, dob, email, phone) VALUES
('John','Doe','1990-05-10','john.doe@example.com','+254700000010'),
('Mary','Achieng','1985-11-22','mary.achieng@example.com','+254700000011');

-- Example appointment
INSERT INTO appointments (patient_id, doctor_id, appointment_datetime, reason)
VALUES (1, 1, '2025-10-01 10:00:00', 'Routine check-up');
