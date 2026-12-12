import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useAuth } from "../context/useAuth";
import api from "../services/api";

function formatFee(fee) {
  if (typeof fee !== "number") return "—";
  return `$${fee}`;
}

function timeToMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function minutesToTime(totalMinutes) {
  const hour = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

// Expand ranges like "09:00-11:00" into 30-minute start times:
// ["09:00", "09:30", "10:00", "10:30"] (a start is valid only if
// the 30-minute appointment still ends within the range).
function getStartTimes(availableSlots) {
  if (!Array.isArray(availableSlots)) return [];

  const times = new Set();
  availableSlots.forEach((slot) => {
    const [startText, endText] = slot.split("-");
    if (!startText || !endText) return;

    const start = timeToMinutes(startText);
    const end = timeToMinutes(endText);

    for (let current = start; current + 30 <= end; current += 30) {
      times.add(minutesToTime(current));
    }
  });

  return [...times].sort();
}

function DoctorDetails() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");

  useEffect(() => {
    let ignoreResult = false;

    (async () => {
      try {
        const { data } = await api.get(`/doctors/${id}`);
        if (!ignoreResult) {
          setDoctor(data.data);
          setError("");
          setLoading(false);
        }
      } catch (err) {
        if (!ignoreResult) {
          setDoctor(null);
          setError(err.message || "Could not load doctor details.");
          setLoading(false);
        }
      }
    })();

    return () => {
      ignoreResult = true;
    };
  }, [id]);

  const startTimes = useMemo(
    () => getStartTimes(doctor?.availableSlots),
    [doctor]
  );

  const today = new Date().toISOString().split("T")[0];

  const handleBookAppointment = async (event) => {
    event.preventDefault();
    setBookingError("");
    setBookingSuccess("");

    if (!date || !time) {
      setBookingError("Please select both a date and a time.");
      return;
    }

    setBooking(true);

    try {
      const { data } = await api.post("/appointments", {
        doctorId: id,
        date,
        time,
        reason: reason.trim() || undefined,
      });

      setBookingSuccess(data.message || "Appointment booked successfully.");
      setDate("");
      setTime("");
      setReason("");
    } catch (err) {
      setBookingError(
        err.message || "Could not book this appointment. Please try again."
      );
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <main className="page">
        <section className="state-card" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <h2>Loading doctor…</h2>
          <p>Please wait while we fetch the doctor profile.</p>
        </section>
      </main>
    );
  }

  if (error || !doctor) {
    return (
      <main className="page">
        <section className="state-card state-card-error" role="alert">
          <h2>Couldn’t load doctor</h2>
          <p>{error || "Doctor not found."}</p>
          <Link className="retry-button details-back-link" to="/doctors">
            Back to Doctors
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page doctor-details-page">
      <Link className="back-link" to="/doctors">
        ← Back to Doctors
      </Link>

      <section className="details-layout">
        <article className="details-card">
          <div className="doctor-card-top">
            <div>
              <h1>{doctor.name}</h1>
              <p className="doctor-specialty">{doctor.specialty}</p>
            </div>
            <div className="doctor-fee" aria-label="Consultation fee">
              {formatFee(doctor.consultationFee)}
              <span>/ visit</span>
            </div>
          </div>

          <dl className="doctor-meta">
            <div>
              <dt>Location</dt>
              <dd>{doctor.location || "—"}</dd>
            </div>
            <div>
              <dt>Experience</dt>
              <dd>{doctor.experience} years</dd>
            </div>
          </dl>

          <div className="doctor-section">
            <h3>Qualifications</h3>
            <p>
              {Array.isArray(doctor.qualifications) &&
              doctor.qualifications.length > 0
                ? doctor.qualifications.join(", ")
                : "—"}
            </p>
          </div>

          <div className="doctor-section">
            <h3>Available Days</h3>
            {Array.isArray(doctor.availableDays) &&
            doctor.availableDays.length > 0 ? (
              <ul className="chip-list">
                {doctor.availableDays.map((day) => (
                  <li className="chip" key={day}>
                    {day}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Not specified</p>
            )}
          </div>

          <div className="doctor-section">
            <h3>Available Time Slots</h3>
            {Array.isArray(doctor.availableSlots) &&
            doctor.availableSlots.length > 0 ? (
              <ul className="chip-list">
                {doctor.availableSlots.map((slot) => (
                  <li className="chip chip-slot" key={slot}>
                    {slot}
                  </li>
                ))}
              </ul>
            ) : (
              <p>Not specified</p>
            )}
          </div>
        </article>

        <aside className="booking-card">
          <h2>Book an Appointment</h2>

          {bookingSuccess && (
            <p className="form-alert form-alert-success" role="status">
              {bookingSuccess}{" "}
              <Link to="/appointments">View my appointments</Link>
            </p>
          )}

          {bookingError && (
            <p className="form-alert form-alert-error" role="alert">
              {bookingError}
            </p>
          )}

          {!isAuthenticated ? (
            <div className="booking-login-note">
              <p>Please login to book an appointment with this doctor.</p>
              <Link className="details-button" to="/login">
                Login to Book
              </Link>
            </div>
          ) : (
            <form onSubmit={handleBookAppointment}>
              <div className="form-group">
                <label htmlFor="appointment-date">Date</label>
                <input
                  id="appointment-date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="appointment-time">Time</label>
                <select
                  id="appointment-time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  required
                >
                  <option value="">Select a time</option>
                  {startTimes.map((startTime) => (
                    <option key={startTime} value={startTime}>
                      {startTime}
                    </option>
                  ))}
                </select>
                {startTimes.length === 0 && (
                  <span className="field-error">
                    No bookable times are available for this doctor.
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="appointment-reason">Reason (optional)</label>
                <textarea
                  id="appointment-reason"
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  placeholder="Briefly describe your concern"
                  rows={3}
                />
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={booking || startTimes.length === 0}
              >
                {booking ? "Booking…" : "Book Appointment"}
              </button>
            </form>
          )}
        </aside>
      </section>
    </main>
  );
}

export default DoctorDetails;
