import { useState } from "react";
import LocationSelectors from "./location-selectors.jsx";
import SiteNavigation from "./site-navigation.jsx";
import createAccountPhoto from "../assets/image.jsx/create1.jpg";
import { ARTISAN_SERVICES } from "../data/artisan-services.js";

function CreateAccount() {
  const [accountType, setAccountType] = useState(() =>
    new URLSearchParams(window.location.search).get("role") === "artisan" ? "artisan" : ""
  );

  return (
    <>
      <SiteNavigation />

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

              <LocationSelectors
                idPrefix="origin"
                asFormFields
                stateFieldName="origin_state"
                lgaFieldName="origin_lga"
                stateLabel="State of Origin *"
                lgaLabel="Local Government of Origin *"
              />

              <LocationSelectors
                idPrefix="residence"
                asFormFields
                stateFieldName="residence_state"
                lgaFieldName="residence_lga"
                stateLabel="State of Residence *"
                lgaLabel="LGA of Residence *"
              />

              <div className="form-group">
                <label htmlFor="town">Town or Community of Residence *</label>
                <input
                  type="text"
                  id="town"
                  name="town"
                  placeholder="Enter town or community"
                  autoComplete="address-level2"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Street Address of Residence *</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Enter street or area"
                  autoComplete="street-address"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">Account Type *</label>
                <select
                  id="role"
                  name="role"
                  value={accountType}
                  onChange={(event) => setAccountType(event.target.value)}
                  required
                >
                  <option value="">Select account type</option>
                  <option value="house_seeker">House Seeker</option>
                  <option value="landlord">Landlord / Property Owner</option>
                  <option value="agent">Real Estate Agent</option>
                  <option value="artisan">Artisan / Service Provider</option>
                </select>
              </div>

              {accountType === "artisan" && (
                <section className="artisan-account-fields" aria-labelledby="artisan-account-heading">
                  <h2 id="artisan-account-heading">Artisan Profile</h2>
                  <p>Add a profile photo and select the service you provide.</p>
                  <div className="artisan-account-grid">
                    <div className="form-group">
                      <label htmlFor="artisan-photo">Profile Photo</label>
                      <input
                        type="file"
                        id="artisan-photo"
                        name="artisan_photo"
                        accept="image/*"
                      />
                      <small>Optional. Choose a clear photo of yourself.</small>
                    </div>

                    <div className="form-group">
                      <label htmlFor="artisan-type">Kind of Artisan *</label>
                      <select id="artisan-type" name="artisan_type" defaultValue="" required>
                        <option value="">Select your trade</option>
                        {ARTISAN_SERVICES.map((service) => (
                          <option key={service.name} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group artisan-about-group">
                      <label htmlFor="artisan-about">About your service</label>
                      <textarea
                        id="artisan-about"
                        name="artisan_about"
                        rows="4"
                        maxLength="500"
                        placeholder="Describe your experience and the services you offer"
                      />
                    </div>
                  </div>
                </section>
              )}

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
                    I agree to RentNaija&apos;s Terms and Conditions and Privacy Policy.
                    <small>
                      Contact <a href="mailto:info@rentnaija.com">RentNaija</a> for
                      copies of these documents.
                    </small>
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