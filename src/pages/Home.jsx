import { Link } from "react-router-dom";
import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";
import "./Home.css";

function Home() {
  // Show only first 3 doctors on the home page as featured
  const featuredDoctors = doctors.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Your Health, Our Priority</h1>
          <p>
            Book appointments with trusted doctors in just a few clicks.
            Quality healthcare made simple and accessible.
          </p>
          <Link to="/doctors" className="hero-btn">
            Find a Doctor →
          </Link>
        </div>
        <div className="hero-image">🩺</div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <h2>50+</h2>
          <p>Expert Doctors</p>
        </div>
        <div className="stat-item">
          <h2>1000+</h2>
          <p>Happy Patients</p>
        </div>
        <div className="stat-item">
          <h2>8+</h2>
          <p>Specialties</p>
        </div>
        <div className="stat-item">
          <h2>24/7</h2>
          <p>Support</p>
        </div>
      </section>

      {/* Featured Doctors Section */}
      <section className="featured">
        <h2 className="section-title">Featured Doctors</h2>
        <p className="section-subtitle">
          Meet our top-rated healthcare professionals
        </p>
        <div className="featured-grid">
          {featuredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
        <Link to="/doctors" className="view-all-btn">
          View All Doctors
        </Link>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-icon">🔍</div>
            <h3>Search Doctor</h3>
            <p>Browse through our list of specialist doctors</p>
          </div>
          <div className="step">
            <div className="step-icon">📅</div>
            <h3>Select Time Slot</h3>
            <p>Pick a convenient date and time for your visit</p>
          </div>
          <div className="step">
            <div className="step-icon">✅</div>
            <h3>Get Confirmation</h3>
            <p>Receive instant confirmation of your appointment</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
