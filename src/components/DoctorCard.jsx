import { Link } from "react-router-dom";
import "./DoctorCard.css";

// This component receives doctor data as props and displays it as a card
function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <img src={doctor.image} alt={doctor.name} className="doctor-image" />

      <div className="doctor-info">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-specialty">{doctor.specialty}</p>

        <div className="doctor-details">
          <span>⭐ {doctor.rating}</span>
          <span>📅 {doctor.experience} yrs exp</span>
        </div>

        <div className="doctor-fee">₹{doctor.fee} / visit</div>

        <div className="doctor-availability">
          {doctor.available.map((day) => (
            <span key={day} className="day-badge">
              {day}
            </span>
          ))}
        </div>

        {/* Link navigates to the booking page for this specific doctor */}
        <Link to={`/book/${doctor.id}`} className="book-btn">
          Book Appointment
        </Link>
      </div>
    </div>
  );
}

export default DoctorCard;
