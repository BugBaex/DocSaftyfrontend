import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { isAuthenticated, logout } from "../services/auth";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(isAuthenticated());
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Update auth state when location changes
  useEffect(() => {
    setLoggedIn(isAuthenticated());
    setUsername(localStorage.getItem("username"));
  }, [location]);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setUsername(null);
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          📝 DocSafe
        </Link>

        <button 
          className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''}`}>
          <li>
            <Link 
              to="/" 
              className={location.pathname === "/" ? "active" : ""}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
          </li>

          <li>
            <Link 
              to="/upload" 
              className={location.pathname === "/upload" ? "active" : ""}
              onClick={closeMobileMenu}
            >
              Upload
            </Link>
          </li>

          <li>
            <Link 
              to="/verify" 
              className={location.pathname === "/verify" ? "active" : ""}
              onClick={closeMobileMenu}
            >
              Verify
            </Link>
          </li>

          {loggedIn ? (
            <li className="user-dropdown" ref={dropdownRef}>
              <button className="user-button" onClick={toggleDropdown}>
                <span className="user-icon">👤</span>
                <span className="username-text">{username}</span>
                <span className="dropdown-arrow">{dropdownOpen ? '▲' : '▼'}</span>
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-item user-info">
                    <span className="user-icon-large">👤</span>
                    <span className="user-name">{username}</span>
                  </div>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout-item" onClick={handleLogout}>
                    <span className="logout-icon">🚪</span>
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </li>
          ) : (
            <>
              <li>
                <Link 
                  to="/login" 
                  className={location.pathname === "/login" ? "active" : ""}
                  onClick={closeMobileMenu}
                >
                  Login
                </Link>
              </li>
              <li>
                <Link 
                  to="/signup" 
                  className={location.pathname === "/signup" ? "active" : ""}
                  onClick={closeMobileMenu}
                >
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;