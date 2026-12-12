# MediConnect – Doctor Appointment Booking System

## About the Project

I built MediConnect as a MERN stack project to make the process of finding doctors and booking appointments simpler.

The idea was to create a platform where patients can register, explore doctors based on their specialty or location, check their details, and book appointments without going through a complicated process.

While building this project, I got practical experience working with React, Node.js, Express, MongoDB, API integration, and authentication.

## What Can You Do With MediConnect?

- Create a patient account and log in securely.
- Browse available doctors.
- Search doctors by specialty and location.
- View doctor profiles and consultation fees.
- Book an appointment based on available slots.
- View your booked appointments.
- Cancel an appointment when needed.

## Tech Stack

- **Frontend:** React.js, Vite, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT and bcryptjs
- **Development Tools:** VS Code, Git, GitHub, Code0

## How I Structured the Project

```text
MediConnect/
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── server/                 # Node.js backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nitishkumar1710/MediConnect.git
cd MediConnect
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

### 4. Add sample doctors

If you want to populate the database with the included sample doctors:

```bash
cd server
node seed.js
```

**Note:** The seed script clears existing doctor records before inserting sample data. The included doctor profiles are fictional and intended only for demonstration.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a patient |
| POST | `/api/auth/login` | Log in a patient |
| GET | `/api/doctors` | Get available doctors |
| GET | `/api/doctors/search` | Search doctors |
| GET | `/api/doctors/:id` | Get doctor details |
| POST | `/api/appointments` | Book an appointment |
| GET | `/api/appointments/my` | View my appointments |
| PATCH | `/api/appointments/:id/cancel` | Cancel an appointment |

## My Experience Using Code0

I used the **Code0 extension in VS Code** during development as an AI coding assistant and mentor. It helped me move faster, especially while setting up the backend and connecting the frontend with the APIs.

Some of the areas where I used Code0 were:

- Creating the initial backend structure and Mongoose models.
- Building doctor APIs and adding search functionality.
- Implementing patient registration, login, and JWT authentication.
- Understanding and fixing errors in the password-hashing middleware.
- Setting up the React pages and authentication flow.
- Connecting doctor listings and appointment management with backend APIs.

I didn't just rely on generated code. I ran the application, checked API responses, verified records in MongoDB Atlas, and tested the main workflows myself.

Code0 made the development process faster and helped me understand and work through issues that would otherwise have taken me longer to debug.

## What I Verified

- Patient registration and login.
- Invalid login credentials.
- Doctor listing and search.
- Appointment booking.
- Viewing patient appointments.
- Appointment cancellation.
- MongoDB data persistence.

## Future Improvements

There are still things I would like to add to MediConnect:

- An AI assistant that understands natural-language doctor searches.
- A separate dashboard for doctors to manage appointment requests.
- Better appointment scheduling and availability management.
- Email notifications and appointment reminders.

## A Small Note

This project is built for learning and demonstration purposes. The doctor profiles are sample data, and the application is not intended to provide medical advice or emergency services.

## Developed By

**Nitish Kumar**

[GitHub – nitishkumar1710](https://github.com/nitishkumar1710)

**Project:** [MediConnect](https://github.com/nitishkumar1710/MediConnect)
