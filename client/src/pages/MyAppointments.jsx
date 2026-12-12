import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function appointmentStatusClass(status) {
  return `status-badge status-${status || "pending"}`;
}

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [cancellingId, setCancellingId] = useState("");
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let ignoreResult = false;

    (async () => {
      try {
        const { data } = await api.get("/appointments/my");
        if (!ignoreResult) {
          setAppointments(Array.isArray(data.data) ? data.data : []);
          setError("");
          setLoading(false);
        }
      } catch (err) {
        if (!ignoreResult) {
          setAppointments([]);
          setError(err.message || "Could not load your appointments.");
          setLoading(false);
        }
      }
    })();

    return () => {
      ignoreResult = true;
    };
  }, [refreshCount]);

  const retryFetch = () => {
    setLoading(true);
    setRefreshCount((count) => count + 1);
  };

  const handleCancel = async (appointmentId) => {
    setActionError("");
    setActionSuccess("");
    setCancellingId(appointmentId);

    try {
      const { data } = await api.patch(`/appointments/${appointmentId}/cancel`);
      setActionSuccess(data.message || "Appointment cancelled successfully.");

      // Refresh the list after cancellation.
      setRefreshCount((count) => count + 1);
    } catch (err) {
      setActionError(err.message || "Could not cancel this appointment.");
    } finally {
      setCancellingId("");
    }
  };

  const canCancel = (appointment) =>
    appointment.status === "pending" || appointment.status === "confirmed";

  return (
    <main className="page appointments-page">
      <header className="doctors-header">
        <div>
          <h1>My Appointments</h1>
          <p>Your booked appointments with MediConnect doctors.</p>
        </div>
        <div className="doctor-count" aria-label={`${appointments.length} appointments`}>
          {appointments.length}{" "}
          {appointments.length === 1 ? "appointment" : "appointments"}
        </div>
      </header>

      {actionSuccess && (
        <p className="form-alert form-alert-success page-alert" role="status">
          {actionSuccess}
        </p>
      )}

      {actionError && (
        <p className="form-alert form-alert-error page-alert" role="alert">
          {actionError}
        </p>
      )}

      {loading ? (
        <section className="state-card" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <h2>Loading appointments…</h2>
          <p>Please wait while we fetch your appointments.</p>
        </section>
      ) : error ? (
        <section className="state-card state-card-error" role="alert">
          <h2>Couldn’t load appointments</h2>
          <p>{error}</p>
          <button type="button" className="retry-button" onClick={retryFetch}>
            Try Again
          </button>
        </section>
      ) : appointments.length === 0 ? (
        <section className="state-card" aria-live="polite">
          <h2>No appointments yet</h2>
          <p>You haven&apos;t booked any appointments yet.</p>
          <Link className="retry-button details-back-link" to="/doctors">
            Browse Doctors
          </Link>
        </section>
      ) : (
        <section className="appointment-list" aria-label="My appointments">
          {appointments.map((appointment) => (
            <article className="appointment-card" key={appointment._id}>
              <div className="appointment-main">
                <div>
                  <h2>{appointment.doctor?.name || "Doctor"}</h2>
                  <p className="doctor-specialty">
                    {appointment.doctor?.specialty || "—"}
                  </p>
                </div>
                <span className={appointmentStatusClass(appointment.status)}>
                  {appointment.status}
                </span>
              </div>

              <dl className="appointment-meta">
                <div>
                  <dt>Date</dt>
                  <dd>{formatDate(appointment.date)}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{appointment.time || "—"}</dd>
                </div>
                {appointment.reason && (
                  <div>
                    <dt>Reason</dt>
                    <dd>{appointment.reason}</dd>
                  </div>
                )}
              </dl>

              {canCancel(appointment) && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => handleCancel(appointment._id)}
                  disabled={cancellingId === appointment._id}
                >
                  {cancellingId === appointment._id
                    ? "Cancelling…"
                    : "Cancel Appointment"}
                </button>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default MyAppointments;
