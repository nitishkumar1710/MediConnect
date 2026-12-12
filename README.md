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
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Browse available doctors.
- Search doctors by specialty and location.
- View doctor profiles and consultation fees.
- Book appointments using available slots.
- View and cancel booked appointments.
- MongoDB persistence.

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

## Running the Project Locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or
