import { useState } from "react";
import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";
import "./Doctors.css";

function Doctors() {
  // State for search input and specialty filter
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");

  // Get unique specialties from doctor data for the filter dropdown
  const specialties = ["All", ...new Set(doctors.map((d) => d.specialty))];

  // Filter doctors based on search text and selected specialty
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesSpecialty =
      specialty === "All" || doctor.specialty === specialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="doctors-page">
      <h1 className="page-title">Our Doctors</h1>
      <p className="page-subtitle">
        Find and book appointments with our experienced doctors
      </p>

      {/* Search and Filter Controls */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by doctor name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className="filter-select"
        >
          {specialties.map((spec) => (
            <option key={spec} value={spec}>
              {spec}
            </option>
          ))}
        </select>
      </div>

      {/* Doctor Cards Grid */}
      {filteredDoctors.length > 0 ? (
        <div className="doctors-grid">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <p className="no-results">No doctors found. Try a different search.</p>
      )}
    </div>
  );
}

export default Doctors;
