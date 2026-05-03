import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  // useLocation gives us the current URL path
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">🏥</span>
        <Link to="/" className="navbar-title">
          MediCare
        </Link>
      </div>

      <ul className="navbar-links">
        <li>
          <Link
            to="/"
            className={location.pathname === "/" ? "active" : ""}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/doctors"
            className={location.pathname === "/doctors" ? "active" : ""}
          >
            Doctors
          </Link>
        </li>
        <li>
          <Link
            to="/dashboard"
            className={location.pathname === "/dashboard" ? "active" : ""}
          >
            My Appointments
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
