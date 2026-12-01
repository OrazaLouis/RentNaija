import AboutDropdown from "./about-dropdown.jsx";
import HowItWorksDropdown from "./how-it-works-dropdown.jsx";
import LocationSelectors from "./location-selectors.jsx";
import designerImage from "../assets/image.jsx/Designer.jpg";
import estateImage from "./estate1.jpg";

function Index() {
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

      <section className="hero-section">
        <div className="about">
          <h1>
            <span>
              Welcome to <strong>RentNaija</strong>
            </span>
          </h1>

          <p>
            Find rental accommodation across Nigeria, with options for different needs,
            locations, and budgets.
          </p>
        </div>

        <div className="hero-heading">
          <h2>What We Offer</h2>

          <ul>
            <li>Self-contained apartments</li>
            <li>Single rooms and shared apartments</li>
            <li>One, two and three-bedroom flats</li>
            <li>Duplexes and luxury apartments</li>
            <li>Student accommodation and lodges</li>
            <li>Roommate connections</li>
            <li>Short-let apartments</li>
            <li>Commercial properties</li>
          </ul>
        </div>
      </section>

      <section
        className="home-cta-section"
        aria-labelledby="home-cta-heading"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 42, 31, 0.42), rgba(7, 42, 31, 0.58)), url("${designerImage}")`,
        }}
      >
        <div className="home-cta-content">
          <p className="home-cta-eyebrow">Make your next move</p>
          <h2 id="home-cta-heading">Find a place to call home</h2>
          <p>
            Looking for a home or ready to share a property? Get started with RentNaija.
          </p>
          <div className="home-cta-actions">
            <a className="home-cta-button home-cta-button-primary" href="./create-account.html">
              Create Account
            </a>
            <a className="home-cta-button home-cta-button-secondary" href="./post-house.html">
              Post a House
            </a>
          </div>
        </div>
      </section>

      <section className="verification-overview" aria-labelledby="verification-heading">
        <div className="verification-overview-header">
          <p className="verification-eyebrow">Safer house hunting</p>
          <h2 id="verification-heading">Know what each verification tag means</h2>
          <p>
            Inspection tags should only be applied after a RentNaija reviewer completes
            the stated check. A lister cannot award a verified tag to their own property.
          </p>
        </div>

        <div className="verification-tags">
          <article className="verification-tag-card">
            <span className="verification-badge verification-badge-pending">Pending review</span>
            <h3>Not verified yet</h3>
            <p>The inspection request has not been reviewed. Confirm details independently before paying.</p>
          </article>
          <article className="verification-tag-card">
            <span className="verification-badge verification-badge-physical">Physically inspected</span>
            <h3>On-site check completed</h3>
            <p>A reviewer visited the property and checked its location and visible condition.</p>
          </article>
          <article className="verification-tag-card">
            <span className="verification-badge verification-badge-virtual">Virtually inspected</span>
            <h3>Live video check completed</h3>
            <p>A reviewer completed a live video walkthrough. This is not the same as an in-person visit.</p>
          </article>
        </div>
        <p className="verification-notice">
          <span className="verification-notice-track">
            <span className="verification-notice-copy">
              Verification requests and reviewer-issued tags are not connected to a server yet.
              No listing is currently verified through this website.
            </span>
            <span className="verification-notice-copy" aria-hidden="true">
              Verification requests and reviewer-issued tags are not connected to a server yet.
              No listing is currently verified through this website.
            </span>
            <span className="verification-notice-copy" aria-hidden="true">
              Verification requests and reviewer-issued tags are not connected to a server yet.
              No listing is currently verified through this website.
            </span>
          </span>
        </p>
      </section>

      <main id="why-page">
        <section className="why">
          <div className="why-card" tabIndex={0}>
            <h2>Why Choose RentNaija?</h2>
            <div className="section-heading why-writeup">
              <ul>
                <li>Easy property discovery.</li>
                <li>Accommodation across Nigeria.</li>
                <li>Different options for different budgets.</li>
                <li>Convenient property listings.</li>
                <li>Access to landlords and property agents.</li>
                <li>A simpler house-hunting experience.</li>
              </ul>
            </div>
          </div>

          <div className="why-card" tabIndex={0}>
            <h2>Our Vision</h2>
            <p className="why-writeup">
              To become one of Nigeria&apos;s leading online accommodation platforms,
              transforming how people search for, discover and secure rental properties.
            </p>
          </div>
        </section>
      </main>

      <section
        className="estate-feature"
        aria-labelledby="estate-feature-heading"
        style={{ backgroundImage: `url("${estateImage}")` }}
      >
        <div className="estate-feature-content">
          <p className="estate-feature-eyebrow">Explore better living</p>
          <h2 id="estate-feature-heading">Find your place in the right estate</h2>
          <p>
            Discover comfortable homes in secure, accessible neighbourhoods across Nigeria.
            Compare your options and choose a rental that fits your lifestyle.
          </p>
          <a className="estate-feature-link" href="./post-house.html">
            Explore available homes
          </a>
        </div>
      </section>

    </>
  )
}
export default Index;