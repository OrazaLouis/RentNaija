import { useState } from "react";
import AboutDropdown from "./about-dropdown.jsx";
import BrandLogo from "./brand-logo.jsx";
import HowItWorksDropdown from "./how-it-works-dropdown.jsx";
import LocationSelectors from "./location-selectors.jsx";

function SiteNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenuOnLinkClick(event) {
    if (event.target instanceof Element && event.target.closest("a")) {
      setIsMenuOpen(false);
    }
  }

  return (
    <nav className="navbar" id="home">
      <div className="nav-container">
        <BrandLogo />

        <button
          type="button"
          className="nav-menu-toggle"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span className="nav-menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <ul
          id="primary-navigation"
          className={`nav-links${isMenuOpen ? " nav-links-open" : ""}`}
          onClick={closeMenuOnLinkClick}
        >
          <li><a href="./index.html#home">Home</a></li>
          <li><AboutDropdown /></li>
          <li><a href="./post-house.html">Post a House</a></li>
          <li><a href="./lister-dashboard.html">Listings</a></li>
          <li><a href="./artisans.html">Artisans</a></li>
          <li><HowItWorksDropdown /></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="./create-account.html">Create Account</a></li>
          <li><a href="./login.html">Login</a></li>
          <li><LocationSelectors idPrefix="search" /></li>
        </ul>
      </div>
    </nav>
  );
}

export default SiteNavigation;
