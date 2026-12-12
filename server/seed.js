require('dotenv').config();

const mongoose = require('mongoose');
const Doctor = require('./models/doctor');

// Sample doctors — all data passes the Doctor schema validations:
const sampleDoctors = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Cardiology",
    location: "New York, NY",
    experience: 8,
    consultationFee: 250,
    qualifications: ["MD", "Board Certified in Cardiology"],
    availableDays: ["Monday", "Wednesday", "Friday"],
    availableSlots: ["09:00-11:00", "14:00-16:00"]
  },
  {
    name: "Dr. Chen Wei",
    specialty: "Dermatology & Surgery",
    location: "Boston, MA",
    experience: 12,
    consultationFee: 350,
    qualifications: ["MD PhD", "Residency in Dermatology"],
    availableDays: ["Tuesday", "Thursday", "Saturday"],
    availableSlots: ["10:00-12:00"]
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Pediatrics",
    location: "St. Mary's Hospital",
    experience: 5,
    consultationFee: 200,
    qualifications: ["MBBS", "MD in Pediatrics"],
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    availableSlots: ["08:00-10:00"]
  },
  {
    name: "Dr. Marcus Aurelius",
    specialty: "Orthopedic Surgery",
    location: "Chicago-IL",
    experience: 15,
    consultationFee: 500,
    qualifications: ["MS Orthopedics", "Fellowship in Spine Surgery"],
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    availableSlots: ["09:00-12:00", "14:00-17:00"]
  },
  {
    name: "Dr. Elena Rodriguez",
    specialty: "Neurology",
    location: "San Francisco, CA",
    experience: 3,
    consultationFee: 300,
    qualifications: ["MD Neurology"],
    availableDays: ["Tuesday", "Thursday"],
    availableSlots: ["09:30-11:30"]
  }
];

const seedDB = async () => {
  try {
    // Connect to MongoDB using the URI from your .env file (MONGO_URI)
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mediconnect');
    console.log('MongoDB connected for seeding...');

    // Clear existing doctors (optional — remove if you want to keep existing data)
    await Doctor.deleteMany({});
    console.log('Cleared existing doctors');

    // Insert the 5 sample doctors
    await Doctor.insertMany(sampleDoctors);
    console.log('Sample doctors inserted successfully!');

    // Close connection
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDB();