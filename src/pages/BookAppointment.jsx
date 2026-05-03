import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import doctors from "../data/doctors";
import "./BookAppointment.css";

function BookAppointment() {
  // useParams extracts the doctor ID from the URL (e.g., /book/3)
  const { id } = useParams();
  // useNavigate lets us redirect to another page after booking
  const navigate = useNavigate();

  // Find the doctor whose ID matches the URL parameter
  const doctor = doctors.find((d) => d.id === parseInt(id));

  // Form state for patient details and selected slot
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  // If doctor not found, show error message
  if (!doctor) {
    return (
      <div className="booking-page">
        <h2>Doctor not found!</h2>
        <button onClick={() => navigate("/doctors")} className="back-btn">
          Go Back to Doctors
        </button>
      </div>
    );
  }

  // Handle form submission
  const handleBooking = (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    // Validate all fields are filled
    if (!patientName || !patientPhone || !selectedDate || !selectedSlot) {
      alert("Please fill in all fields and select a time slot.");
      return;
    }

    // Create appointment object
    const appointment = {
      id: Date.now(), // unique ID using timestamp
      doctorName: doctor.name,
      specialty: doctor.specialty,
      fee: doctor.fee,
      patientName,
      patientPhone,
      date: selectedDate,
      slot: selectedSlot,
      status: "Confirmed",
    };

    // Get existing appointments from localStorage (or empty array)
    const existing = JSON.parse(localStorage.getItem("appointments") || "[]");
    // Add new appointment and save back to localStorage
    existing.push(appointment);
    localStorage.setItem("appointments", JSON.stringify(existing));

    alert("Appointment booked successfully!");
    navigate("/dashboard"); // Redirect to dashboard
  };

  // Get today's date in YYYY-MM-DD format for the date input minimum
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="booking-page">
      <div className="booking-container">
        {/* Doctor Info Card */}
        <div className="booking-doctor-info">
          <img src={doctor.image} alt={doctor.name} className="booking-doc-img" />
          <h2>{doctor.name}</h2>
          <p className="booking-specialty">{doctor.specialty}</p>
          <div className="booking-meta">
            <span>⭐ {doctor.rating}</span>
            <span>📅 {doctor.experience} yrs</span>
            <span>💰 ₹{doctor.fee}</span>
          </div>
          <div className="booking-days">
            <p>Available on:</p>
            <div className="days-list">
              {doctor.available.map((day) => (
                <span key={day} className="day-badge">{day}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form className="booking-form" onSubmit={handleBooking}>
          <h2>Book Your Appointment</h2>

          <div className="form-group">
            <label htmlFor="patientName">Full Name</label>
            <input
              id="patientName"
              type="text"
              placeholder="Enter your full name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="patientPhone">Phone Number</label>
            <input
              id="patientPhone"
              type="tel"
              placeholder="Enter your phone number"
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="appointmentDate">Preferred Date</label>
            <input
              id="appointmentDate"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={today}
              required
            />
          </div>

          <div className="form-group">
            <label>Select Time Slot</label>
            <div className="slots-grid">
              {doctor.slots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  className={`slot-btn ${selectedSlot === slot ? "selected" : ""}`}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
