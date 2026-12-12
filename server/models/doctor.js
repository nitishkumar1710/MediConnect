const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            validate: {
                validator: function(v) {
                    return v.length >= 2; // Minimum 2 characters for name
                },
                message: 'Doctor name must be at least 2 characters'
            }
        },

        specialty: {
            type: String,
            required: true,
            trim: true,
            validate: {
                validator: function(v) {
                    // Letters, spaces, ampersands and hyphens are allowed
                    // (e.g. "Cardiology", "Dermatology & Surgery", "Plastic Surgery - Micro")
                    return /^[a-zA-Z\s&-]+$/u.test(v);
                },
                message: 'Specialty should contain only letters, spaces, ampersands, and hyphens'
            }
        },

        location: {
            type: String,
            required: true,
            trim: true,
            validate: {
                validator: function(v) {
                    // Letters, numbers, spaces, commas, hyphens, periods and apostrophes are allowed
                    // (e.g. "New York", "Boston, MA", "St. Mary's Hospital")
                    return /^[a-zA-Z0-9\s,.'-]+$/u.test(v);
                },
                message: 'Location should contain only letters, numbers, spaces, commas, hyphens, periods, and apostrophes'
            }
        },

        experience: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: function(v) {
                    return v <= 60; // Maximum 60 years experience
                },
                message: 'Experience cannot exceed 60 years'
            }
        },

        consultationFee: {
            type: Number,
            required: true,
            min: 0,
        },

        qualifications: {
            type: [String],
            required: true,
            validate: {
                validator: function(v) {
                    return v.length >= 1; // At least one qualification
                },
                message: 'At least one qualification is required'
            }
        },

        availableDays: {
            type: [String],
            default: [],
            validate: {
                validator: function(v) {
                    // Valid day names
                    const validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
                    return v.every(day => validDays.includes(day));
                },
                message: 'Available days must be valid day names (Monday-Sunday)'
            }
        },

        availableSlots: {
            type: [String],
            default: [],
            validate: {
                validator: function(v) {
                    // Valid time slot format: HH:MM-HH:MM (24-hour format),
                    // with hours 00-23, minutes 00-59, and end time after start time
                    const slotPattern = /^(\d{2}):(\d{2})-(\d{2}):(\d{2})$/;
                    return v.every(slot => {
                        const match = slot.match(slotPattern);
                        if (!match) return false;
                        const startH = parseInt(match[1], 10);
                        const startM = parseInt(match[2], 10);
                        const endH = parseInt(match[3], 10);
                        const endM = parseInt(match[4], 10);
                        if (startH > 23 || startM > 59 || endH > 23 || endM > 59) return false;
                        const startMinutes = startH * 60 + startM;
                        const endMinutes = endH * 60 + endM;
                        return endMinutes > startMinutes;
                    });
                },
                message: 'Available slots must be in HH:MM-HH:MM format (e.g., 09:00-10:00) with valid times and end after start'
            }
        },

        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
            validate: {
                validator: function(v) {
                    return Number.isInteger(v) || (v % 1 === 0.5); // Allow integers and .5 increments
                },
                message: 'Rating must be an integer or half-integer (0, 0.5, 1, 1.5, ..., 5)'
            }
        },

        isAvailable: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Doctor", doctorSchema);