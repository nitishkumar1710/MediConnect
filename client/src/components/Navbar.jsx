import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <header className="navbar">
      <Link to="/doctors" className="navbar-brand">
        MediConnect
      </Link>

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink to="/doctors" className={linkClass}>
          Doctors
        </NavLink>
        <NavLink to="/appointments" className={linkClass}>
          My Appointments
        </NavLink>

        {isAuthenticated ? (
          <>
            <span className="navbar-user">
              {user?.name ? `Hi, ${user.name}` : "My Account"}
            </span>
            <button type="button" className="navbar-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
            <NavLink to="/register" className={linkClass}>
              Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
