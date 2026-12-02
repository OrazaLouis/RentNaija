import SiteNavigation from "./site-navigation.jsx";
import loginBackground from "../assets/login2.jpg";

function Login() {
  return (
    <>
      <SiteNavigation />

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

              <a
                href="mailto:info@rentnaija.com?subject=Password%20Reset%20Request"
                className="forgot-link"
              >
                Need help signing in?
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