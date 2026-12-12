# MediConnect – Doctor Appointment Booking System

**A MERN stack application for finding doctors and managing appointments.**

## Live Demo

- **Frontend:** https://medi-connect-phi-one.vercel.app/
- **Backend API:** https://mediconnect-api-hdwf.onrender.com
- **GitHub Repository:** https://github.com/nitishkumar1710/MediConnect

## About the Project

I built MediConnect as a MERN stack project to make finding doctors and booking appointments simpler.

Patients can create an account, browse doctors by specialty or location, view their profiles and consultation fees, and book appointments through the application.

Building this project gave me practical experience with React, Node.js, Express, MongoDB, REST APIs, and authentication.

## Features

- Patient registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Browse available doctors.
- Search doctors by specialty and location.
- View doctor profiles and consultation fees.
- Book appointments using available slots.
- View and cancel booked appointments.
- MongoDB data persistence.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Development Tools | VS Code, Git, GitHub, Code0 |
| Deployment | Vercel, Render |

## Project Structure

```text
MediConnect/
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── server.js
│   └── seed.js
│
├── CODE0_PROMPT_LOG.md
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nitishkumar1710/MediConnect.git
cd MediConnect
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

For local development, create a `.env` file inside `client`:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

### 4. Add sample doctors

To populate the database with sample doctor records:

```bash
cd server
node seed.js
```

**Note:** The seed script clears existing doctor records before inserting sample data. The doctor profiles are fictional and intended only for demonstration.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a patient |
| POST | `/api/auth/login` | Patient login |
| GET | `/api/doctors` | Get available doctors |
| GET | `/api/doctors/search` | Search doctors |
| GET | `/api/doctors/:id` | Get doctor details |
| POST | `/api/appointments` | Book an appointment |
| GET | `/api/appointments/my` | View patient appointments |
| PATCH | `/api/appointments/:id/cancel` | Cancel an appointment |

## Code0-Assisted Development

I used the Code0 extension in VS Code as an AI coding assistant during development. It helped me understand implementation approaches, generate initial code, and debug issues.

The main areas where I used Code0 included:

1. Backend structure and Mongoose models.
2. Doctor listing, profile and search APIs.
3. Patient registration, login and JWT authentication.
4. Appointment booking, listing and cancellation.
5. React pages, authentication flow and frontend-backend integration.

I independently ran the application, checked API responses, verified database records in MongoDB Atlas, and tested the main workflows.

For a detailed activity-wise record of Code0 assistance and verification, see [CODE0_PROMPT_LOG.md](./CODE0_PROMPT_LOG.md).

## Testing and Verification

The following workflows were tested:

- Patient registration and login.
- Invalid login credentials.
- Doctor listing and search.
- Appointment booking.
- Viewing patient appointments.
- Appointment cancellation.
- MongoDB data persistence.
- Main frontend workflows on the deployed application.

## Future Improvements

- AI assistant for natural-language doctor searches.
- Separate doctor dashboard to manage appointment requests.
- Improved appointment availability management.
- Email notifications and appointment reminders.

## Limitations

- Doctor profiles are fictional sample records.
- The application is intended for learning and demonstration purposes.
- It does not provide medical advice or emergency services.
- Payment processing and video consultations are not implemented.

## Developed By

**Nitish Kumar**

- GitHub: https://github.com/nitishkumar1710
- Project: https://github.com/nitishkumar1710/MediConnect
