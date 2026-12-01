import AboutDropdown from "./about-dropdown.jsx";
import HowItWorksDropdown from "./how-it-works-dropdown.jsx";
import LocationSelectors from "./location-selectors.jsx";
import loginBackground from "../assets/login2.jpg";

function Login() {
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

      <main
        className="login-section"
        style={{
          backgroundImage: `linear-gradient(rgba(3, 35, 25, 0.42), rgba(3, 35, 25, 0.42)), url("${loginBackground}")`,
        }}
      >
        <div className="login-card">
          <div className="login-icon"></div>

          <h1>Welcome Back!</h1>

          <p className="login-subtitle">
            Login to your RentNaija account to continue.
          </p>

          <form id="loginForm">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="Enter your email address" autoComplete="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-wrapper">
                <input type="password" id="password" name="password" placeholder="Enter your password" autoComplete="current-password" required />
                <button type="button" id="togglePassword" className="toggle-password">
                  Show
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" name="remember" />
                Remember Me
              </label>

              <a href="forgot-password.html" className="forgot-link">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-btn">
              Login to Account
            </button>

            <p id="loginMessage" className="login-message" aria-live="polite"></p>
          </form>

          <div className="register-link">
            <p>Don&apos;t have an account?</p>
            <a href="./create-account.html">Create an Account</a>
          </div>
        </div>
      </main>
    </>
  )
}

export default Login;