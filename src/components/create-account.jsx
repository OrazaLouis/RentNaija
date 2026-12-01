import AboutDropdown from "./about-dropdown.jsx";
import HowItWorksDropdown from "./how-it-works-dropdown.jsx";
import LocationSelectors from "./location-selectors.jsx";
import createAccountPhoto from "../assets/image.jsx/create1.jpg";

function CreateAccount() {
  return (
    <>
      <nav className="navbar" id="home">
          <div className="nav-container">
            <a href="./index.html#home" className="logo">
              Rent<span>Naija</span>
            </a>

            <ul className="nav-links">
              <li><a href="./index.html#home">Home</a></li>
              <li><AboutDropdown /></li>
              <li><a href="./post-house.html">Post a House</a></li>
              <li><a href="./artisans.html">Artisans</a></li>
              <li><HowItWorksDropdown /></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="./create-account.html">Create Account</a></li>
              <li><a href="./login.html">Login</a></li>
              <li><LocationSelectors idPrefix="search" /></li>
            </ul>
          </div>
      </nav>

      <div className="back-home">
        <a href="./index.html">← Back to Home</a>
      </div>

      <main
        className="register-section"
        style={{
          backgroundImage: `linear-gradient(rgba(3, 35, 25, 0.42), rgba(3, 35, 25, 0.42)), url("${createAccountPhoto}")`,
        }}
      >
        <div className="register-layout">
          <div className="register-card">
            <div className="register-icon"></div>

            <h1>Create Your Account</h1>

            <p className="subtitle">
              Join RentNaija to find a home, advertise a property, or offer your
              professional services.
            </p>

            <form id="registerForm" className="create-account-form">
              <div className="form-group">
                <label htmlFor="fullname">Full Name *</label>
                <input type="text" id="fullname" name="fullname" placeholder="Enter your full name" autoComplete="name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" placeholder="Enter your email address" autoComplete="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input type="tel" id="phone" name="phone" placeholder="e.g. 08012345678" autoComplete="tel" required />
              </div>

              <div className="form-group">
                <label htmlFor="role">Account Type *</label>
                <select
                  id="role"
                  name="role"
                  defaultValue={new URLSearchParams(window.location.search).get("role") === "artisan" ? "artisan" : ""}
                  required
                >
                  <option value="">Select account type</option>
                  <option value="house_seeker">House Seeker</option>
                  <option value="landlord">Landlord / Property Owner</option>
                  <option value="agent">Real Estate Agent</option>
                  <option value="artisan">Artisan / Service Provider</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <div className="password-wrapper">
                  <input type="password" id="password" name="password" placeholder="Create a password" minLength="8" autoComplete="new-password" required />
                  <button type="button" className="toggle-password" data-target="password">
                    Show
                  </button>
                </div>
                <small>Use at least 8 characters.</small>
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <div className="password-wrapper">
                  <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Enter your password again" minLength="8" autoComplete="new-password" required />
                  <button type="button" className="toggle-password" data-target="confirmPassword">
                    Show
                  </button>
                </div>
              </div>

              <div className="terms">
                <label>
                  <input type="checkbox" id="terms" name="terms" required />
                  <span>
                    I agree to the <a href="terms.html">Terms and Conditions</a> and <a href="privacy.html">Privacy Policy</a>.
                  </span>
                </label>
              </div>

              <button type="submit" className="register-btn">
                Create Account
              </button>

              <p id="message" className="message" role="status" aria-live="polite"></p>
            </form>

            <div className="login-link">
              <p>
                Already have an account? <a href="./login.html">Login here</a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default CreateAccount;