# Clinic CRUD - Node.js + MySQL

## Setup

1. Clone the repo:
   git clone https://github.com/<your-username>/clinic-crud.git
   cd clinic-crud

2. Create the database:
   mysql -u root -p < sql/clinic_db.sql

3. Copy env:
   cp .env.example .env
   # Edit .env with your DB credentials

4. Install dependencies:
   npm install

5. Run:
   npm start
   # or `npm run dev` if you have nodemon

Server will run on http://localhost:3000 (or PORT from .env).

## API Endpoints

### Patients
- POST /api/patients
  - Body: { "first_name": "John", "last_name":"Doe", "dob":"1990-01-01", "email":"j@example.com", "phone":"+2547..." }
- GET /api/patients
- GET /api/patients/:id
- PUT /api/patients/:id
- DELETE /api/patients/:id

### Appointments
- POST /api/appointments
  - Body: { "patient_id": 1, "doctor_id": 1, "appointment_datetime": "2025-10-01 10:00:00", "reason": "Checkup" }
- GET /api/appointments
- GET /api/appointments/:id
- PUT /api/appointments/:id
- DELETE /api/appointments/:id

## Example curl
Create a patient:
curl -X POST http://localhost:3000/api/patients -H "Content-Type: application/json" -d '{"first_name":"John","last_name":"Doe"}'

Create appointment:
curl -X POST http://localhost:3000/api/appointments -H "Content-Type: application/json" -d '{"patient_id":1,"doctor_id":1,"appointment_datetime":"2025-10-01 10:00:00","reason":"Follow-up"}'

## What to submit
- GitHub repository link with:
  - `sql/clinic_db.sql`
  - `src/` folder (all source code)
  - `README.md`
  - `.env.example`
