import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  // State to store appointments loaded from localStorage
  const [appointments, setAppointments] = useState([]);

  // useEffect runs once when component mounts to load saved appointments
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("appointments") || "[]");
    setAppointments(saved);
  }, []);

  // Function to cancel (delete) an appointment
  const cancelAppointment = (appointmentId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );
    if (confirmCancel) {
      // Filter out the cancelled appointment
      const updated = appointments.filter((apt) => apt.id !== appointmentId);
      setAppointments(updated);
      localStorage.setItem("appointments", JSON.stringify(updated));
    }
  };

  return (
    <div className="dashboard-page">
      <h1 className="page-title">My Appointments</h1>
      <p className="page-subtitle">View and manage your booked appointments</p>

      {appointments.length === 0 ? (
        // Show empty state if no appointments
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No Appointments Yet</h3>
          <p>You haven't booked any appointments. Find a doctor to get started!</p>
          <Link to="/doctors" className="find-doctor-btn">
            Find a Doctor
          </Link>
        </div>
      ) : (
        // Show appointment cards
        <div className="appointments-list">
          {appointments.map((apt) => (
            <div key={apt.id} className="appointment-card">
              <div className="apt-header">
                <div>
                  <h3 className="apt-doctor">{apt.doctorName}</h3>
                  <p className="apt-specialty">{apt.specialty}</p>
                </div>
                <span className="apt-status">{apt.status}</span>
              </div>

              <div className="apt-details">
                <div className="apt-detail-item">
                  <span className="apt-label">👤 Patient</span>
                  <span>{apt.patientName}</span>
                </div>
                <div className="apt-detail-item">
                  <span className="apt-label">📞 Phone</span>
                  <span>{apt.patientPhone}</span>
                </div>
                <div className="apt-detail-item">
                  <span className="apt-label">📅 Date</span>
                  <span>{apt.date}</span>
                </div>
                <div className="apt-detail-item">
                  <span className="apt-label">🕐 Time</span>
                  <span>{apt.slot}</span>
                </div>
                <div className="apt-detail-item">
                  <span className="apt-label">💰 Fee</span>
                  <span>₹{apt.fee}</span>
                </div>
              </div>

              <button
                className="cancel-btn"
                onClick={() => cancelAppointment(apt.id)}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
