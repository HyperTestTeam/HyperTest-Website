
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

// Services dropdown items - mee actual pages ki marchukondi
const SERVICES = [
  { label: "Consulting", path: "/services/consulting" },
  { label: "Investments", path: "/services/investments" },
  { label: "Advisory", path: "/services/advisory" },
];

export default function Header({ onChatClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const location = useLocation();
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  if (prevPathname !== location.pathname) {
    setPrevPathname(location.pathname);
    setMenuOpen(false);
  }

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  // THEME: apply to <html data-theme="...">
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"));

  // PREVENT BACKGROUND SCROLL WHEN MENU IS OPEN
  useEffect(() => {
    if (!menuOpen) return;

    const scrollPosition = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.scrollTo(0, scrollPosition);
    };
  }, [menuOpen]);

  // ACTIVE LINK CHECK
  const isActive = (path) => location.pathname === path;
  const isServicesActive = location.pathname.startsWith("/services");

  return (
    <>
      <header className="hyper-header">
        {/* LOGO */}
        <Link to="/" className="header-logo" onClick={closeMenu}>
          <img src="/Quintera_logo.png" alt="Quintera Holdings logo" />
          <span className="logo-text">
            <span className="logo-name">Quintera</span>
            <span className="logo-sub">Holdings</span>
            <span className="logo-tag">Vision • Integrity • Impact</span>
          </span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* NAVIGATION */}
        <nav
          id="main-navigation"
          className={`header-nav ${menuOpen ? "active" : ""}`}
        >
          <Link
            to="/"
            className={isActive("/") ? "active-link" : ""}
            onClick={closeMenu}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={isActive("/about") ? "active-link" : ""}
            onClick={closeMenu}
          >
            About Us
          </Link>

          {/* SERVICES DROPDOWN */}
          <div className={`nav-dropdown ${servicesOpen ? "open" : ""}`}>
            <button
              type="button"
              className={`dropdown-trigger ${
                isServicesActive ? "active-link" : ""
              }`}
              onClick={() => setServicesOpen((o) => !o)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services

              <svg
                className="chevron"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <div className="dropdown-menu">
              <Link to="/services" onClick={closeMenu}>
                All Services
              </Link>

              {SERVICES.map((s) => (
                <Link key={s.path} to={s.path} onClick={closeMenu}>
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/forms"
            className={isActive("/forms") ? "active-link" : ""}
            onClick={closeMenu}
          >
            Forms
          </Link>

          <Link
            to="/contact"
            className={isActive("/contact") ? "active-link" : ""}
            onClick={closeMenu}
          >
            Contact Us
          </Link>

          {/* THEME TOGGLE */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            )}

            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </nav>
      </header>

      {/* FLOATING CHAT BUTTON */}
      <button
        type="button"
        className="chat-fab"
        onClick={onChatClick}
        aria-label="Open chat"
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 5a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H8l-4 3.5V13.6A3 3 0 0 1 3 11z" />
          <path d="M18 8.5h.5A2.5 2.5 0 0 1 21 11v5.5a1 1 0 0 1-.4.8L18 19.5V19h-4.5a2.5 2.5 0 0 1-2.4-1.8c3.5-.2 6.9-2.7 6.9-6.2z" />
        </svg>
      </button>
    </>
  );
}
