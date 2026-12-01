import AboutDropdown from "./about-dropdown.jsx";
import HowItWorksDropdown from "./how-it-works-dropdown.jsx";
import LocationSelectors from "./location-selectors.jsx";
import transactionsImage from "../assets/transactions.png";
import joyfulFamilyImage from "../assets/image.jsx/Joyful Family Tablet Time.png";

function PostHouse() {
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

      <header
        className="page-header"
        style={{ backgroundImage: `linear-gradient(rgba(4, 43, 31, 0.42), rgba(8, 115, 75, 0.46)), url("${transactionsImage}")` }}
      >
        <h1>Post Your Property</h1>
        <p>Reach people looking for accommodation with RentNaija.</p>
      </header>

      <main
        className="form-container"
        style={{
          backgroundImage: `linear-gradient(rgba(245, 248, 252, 0.38), rgba(234, 242, 237, 0.44)), url("${joyfulFamilyImage}")`,
        }}
      >
        <form id="postPropertyForm" action="#" method="post" encType="multipart/form-data">
          <section className="form-section">
            <h2>1. House Information</h2>
            <p className="section-description">Enter the basic details of your property.</p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="house-title">House Title *</label>
                <input type="text" id="house-title" name="house_title" placeholder="e.g. Spacious self-contained room" required />
              </div>

              <div className="form-group">
                <label htmlFor="house-type">House Type *</label>
                <select id="house-type" name="house_type" required>
                  <option value="">Select house type</option>
                  <option>Single Room</option>
                  <option>Self-Contained</option>
                  <option>One-Bedroom Apartment</option>
                  <option>Two-Bedroom Apartment</option>
                  <option>Three-Bedroom Apartment</option>
                  <option>Duplex</option>
                  <option>Shared Apartment</option>
                  <option>Shop or Office</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="condition">Property Condition *</label>
                <select id="condition" name="condition" required>
                  <option value="">Select condition</option>
                  <option>Newly Built</option>
                  <option>Newly Renovated</option>
                  <option>Fairly Used</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="rent">Rent Amount (₦) *</label>
                <input type="number" id="rent" name="rent" min="1" placeholder="e.g. 250000" required />
              </div>

              <div className="form-group">
                <label htmlFor="period">Payment Period *</label>
                <select id="period" name="period" required>
                  <option value="">Select payment period</option>
                  <option>Per Month</option>
                  <option>Per 6 Months</option>
                  <option>Per Year</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="caution">Caution Fee (₦)</label>
                <input type="number" id="caution" name="caution_fee" min="0" placeholder="Enter caution fee" />
              </div>

            </div>
          </section>

          <section className="form-section">
            <h2>2. Property Location</h2>
            <p className="section-description">Tell house seekers where your property is located.</p>

            <div className="form-grid">
              <LocationSelectors idPrefix="property" asFormFields />

              <div className="form-group">
                <label htmlFor="town">Town or Community *</label>
                <input type="text" id="town" name="town" placeholder="Enter town or community" required />
              </div>

              <div className="form-group">
                <label htmlFor="address">Street or Area *</label>
                <input type="text" id="address" name="address" placeholder="Enter street or area" required />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>3. Description and Facilities</h2>

            <div className="form-group">
              <label htmlFor="description">House Description *</label>
              <textarea id="description" name="description" rows="5" placeholder="Describe the rooms, kitchen, bathroom, water supply, security, and other features..." required></textarea>
            </div>

            <p className="field-label">Available Facilities</p>

            <div className="facilities-grid">
              <label><input type="checkbox" name="facilities" value="Water" /> Water Supply</label>
              <label><input type="checkbox" name="facilities" value="Electricity" /> Electricity</label>
              <label><input type="checkbox" name="facilities" value="Security" /> Security</label>
              <label><input type="checkbox" name="facilities" value="Parking" /> Parking Space</label>
              <label><input type="checkbox" name="facilities" value="Kitchen" /> Kitchen</label>
              <label><input type="checkbox" name="facilities" value="Bathroom" /> Private Bathroom</label>
              <label><input type="checkbox" name="facilities" value="Wardrobe" /> Wardrobe</label>
              <label><input type="checkbox" name="facilities" value="Internet" /> Internet Access</label>
            </div>
          </section>

          <section className="form-section">
            <h2>4. Upload House Photos</h2>
            <p className="section-description">Choose clear pictures of the exterior and interior.</p>
            <div className="upload-box">
              <div className="upload-icon">📷</div>
              <label htmlFor="photos">Choose House Photos</label>
              <input type="file" id="photos" name="photos" accept="image/*" multiple />
              <p>You can select multiple images.</p>
            </div>
          </section>

          <section className="form-section">
            <h2>5. Request a Listing Inspection</h2>
            <p className="section-description">
              Choose the inspection you want reviewed. This is a request only; it does not
              make your listing verified. Only a RentNaija reviewer can apply an inspection tag.
            </p>

            <fieldset className="inspection-options">
              <legend>Inspection method *</legend>
              <label className="inspection-option">
                <input type="radio" name="inspection_method" value="physical" required />
                <span>
                  <strong>Physical inspection</strong>
                  <small>Request an on-site property check.</small>
                </span>
              </label>
              <label className="inspection-option">
                <input type="radio" name="inspection_method" value="virtual" required />
                <span>
                  <strong>Virtual inspection</strong>
                  <small>Request a live video walkthrough.</small>
                </span>
              </label>
            </fieldset>

            <div className="verification-reminder">
              <span className="verification-reminder-track">
                <span className="verification-reminder-copy">
                  Do not send money before confirming the property, the lister's identity, and
                  the terms of the tenancy. A virtual inspection does not confirm legal ownership.
                </span>
                <span className="verification-reminder-copy" aria-hidden="true">
                  Do not send money before confirming the property, the lister's identity, and
                  the terms of the tenancy. A virtual inspection does not confirm legal ownership.
                </span>
              </span>
            </div>
          </section>

          <section className="form-section">
            <h2>6. Landlord or Agent Details</h2>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="contact-name">Full Name *</label>
                <input type="text" id="contact-name" name="contact_name" placeholder="Enter your full name" required />
              </div>

              <div className="form-group">
                <label htmlFor="role">You Are a *</label>
                <select id="role" name="role" required>
                  <option value="">Select your role</option>
                  <option>Property Owner</option>
                  <option>Real Estate Agent</option>
                  <option>Property Manager</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input type="tel" id="phone" name="phone" placeholder="e.g. 08012345678" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="example@email.com" />
              </div>
            </div>
          </section>

          <div className="agreement">
            <label>
              <input type="checkbox" name="confirmation" required />
              I confirm that the information provided is accurate and that I am authorized to advertise this property.
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Submit Property
          </button>

         
        </form>
      </main>
    </>
  )
}
export default PostHouse;