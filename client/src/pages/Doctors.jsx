import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";

function formatFee(fee) {
  if (typeof fee !== "number") return "—";
  return `$${fee}`;
}

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [nameSearch, setNameSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("");

  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let ignoreResult = false;

    (async () => {
      try {
        const params = {};
        if (specialty.trim()) params.specialty = specialty.trim();
        if (location.trim()) params.location = location.trim();

        // Use the search endpoint whenever specialty and/or location is provided,
        // so the two filters can work together on the backend.
        const endpoint = Object.keys(params).length > 0 ? "/doctors/search" : "/doctors";
        const { data } = await api.get(endpoint, { params });

        if (!ignoreResult) {
          setDoctors(Array.isArray(data.data) ? data.data : []);
          setError("");
          setLoading(false);
        }
      } catch (err) {
        if (!ignoreResult) {
          setDoctors([]);
          setError(err.message || "Could not load doctors. Please try again.");
          setLoading(false);
        }
      }
    })();

    return () => {
      ignoreResult = true;
    };
  }, [specialty, location, refreshCount]);

  const retryFetch = () => {
    setLoading(true);
    setRefreshCount((count) => count + 1);
  };

  // Name search is done on the loaded doctors (backend has no name endpoint).
  const visibleDoctors = useMemo(() => {
    const query = nameSearch.trim().toLowerCase();
    if (!query) return doctors;

    return doctors.filter((doctor) =>
      (doctor.name || "").toLowerCase().includes(query)
    );
  }, [doctors, nameSearch]);

  const hasActiveFilters = Boolean(nameSearch.trim() || specialty.trim() || location.trim());

  const handleSpecialtyChange = (event) => {
    setLoading(true);
    setSpecialty(event.target.value);
  };

  const handleLocationChange = (event) => {
    setLoading(true);
    setLocation(event.target.value);
  };

  const clearFilters = () => {
    setNameSearch("");
    setSpecialty("");
    setLocation("");
    setLoading(true);
  };

  return (
    <main className="page doctors-page">
      <header className="doctors-header">
        <div>
          <h1>Find a Doctor</h1>
          <p>Browse available doctors and choose a time that works for you.</p>
        </div>
        <div className="doctor-count" aria-label={`${visibleDoctors.length} doctors shown`}>
          {visibleDoctors.length} {visibleDoctors.length === 1 ? "doctor" : "doctors"}
        </div>
      </header>

      <section className="filter-card" aria-label="Doctor filters">
        <div className="filter-grid">
          <label className="filter-field">
            <span>Search by name</span>
            <input
              type="search"
              value={nameSearch}
              onChange={(event) => setNameSearch(event.target.value)}
              placeholder="e.g. Sarah"
            />
          </label>

          <label className="filter-field">
            <span>Specialty</span>
            <input
              type="search"
              value={specialty}
              onChange={handleSpecialtyChange}
              placeholder="e.g. Cardiology"
            />
          </label>

          <label className="filter-field">
            <span>Location</span>
            <input
              type="search"
              value={location}
              onChange={handleLocationChange}
              placeholder="e.g. New York"
            />
          </label>

          <div className="filter-actions">
            <button
              type="button"
              className="clear-button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {loading ? (
        <section className="state-card" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <h2>Loading doctors…</h2>
          <p>Please wait while we fetch the latest doctor list.</p>
        </section>
      ) : error ? (
        <section className="state-card state-card-error" role="alert">
          <h2>Couldn’t load doctors</h2>
          <p>{error}</p>
          <button type="button" className="retry-button" onClick={retryFetch}>
            Try Again
          </button>
        </section>
      ) : visibleDoctors.length === 0 ? (
        <section className="state-card" aria-live="polite">
          <h2>No doctors found</h2>
          <p>
            {hasActiveFilters
              ? "No doctors match your current search and filters. Try clearing them."
              : "There are currently no available doctors to show."}
          </p>
          {hasActiveFilters && (
            <button type="button" className="retry-button" onClick={clearFilters}>
              Clear Filters
            </button>
          )}
        </section>
      ) : (
        <section className="doctor-grid" aria-label="Doctors">
          {visibleDoctors.map((doctor) => (
            <article className="doctor-card" key={doctor._id}>
              <div className="doctor-card-top">
                <div>
                  <h2>{doctor.name}</h2>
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
                  {Array.isArray(doctor.qualifications) && doctor.qualifications.length > 0
                    ? doctor.qualifications.join(", ")
                    : "—"}
                </p>
              </div>

              <div className="doctor-section">
                <h3>Available Days</h3>
                {Array.isArray(doctor.availableDays) && doctor.availableDays.length > 0 ? (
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
                {Array.isArray(doctor.availableSlots) && doctor.availableSlots.length > 0 ? (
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

              <Link className="details-button" to={`/doctors/${doctor._id}`}>
                View Details
              </Link>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Doctors;
