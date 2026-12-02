import { useEffect, useState } from "react";
import SiteNavigation from "./site-navigation.jsx";
import designerImage from "../assets/image.jsx/Designer.jpg";
import estateImage from "./estate1.jpg";
import { ARTISAN_SERVICES } from "../data/artisan-services.js";
import { getPropertyListings } from "../data/property-listings.js";

function Index() {
  const [listings, setListings] = useState([]);
  const [listingsError, setListingsError] = useState("");

  useEffect(() => {
    function loadListings() {
      try {
        setListings(getPropertyListings());
        setListingsError("");
      } catch (error) {
        setListingsError(
          error instanceof Error
            ? error.message
            : "Saved property listings could not be loaded."
        );
      }
    }

    loadListings();
    window.addEventListener("storage", loadListings);
    return () => window.removeEventListener("storage", loadListings);
  }, []);

  return (
    <>
      <SiteNavigation />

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
            <li>Short-let apartments</li>
            <li>Commercial properties</li>
          </ul>
        </div>
      </section>

      <section
        className="home-cta-section"
        aria-labelledby="home-cta-heading"
        style={{
          backgroundImage: `linear-gradient(rgba(7, 42, 31, 0.42), rgba(7, 42, 31, 0.58)), url("${designerImage}")`,}}>
      </section>

      <section className="property-listings-section" id="listings" aria-labelledby="property-listings-heading">
        <div className="property-listings-container">
          <div className="property-listings-header">
            <div>
              <p className="property-listings-eyebrow">Find your next home</p>
              <h2 id="property-listings-heading">Recently posted houses</h2>
              <p>Browse properties for sale or rent, added by landlords and agents.</p>
            </div>
          </div>

          {listingsError ? (
            <p className="property-listings-empty" role="alert">{listingsError}</p>
          ) : listings.length === 0 ? (
            <div className="property-listings-empty">
              <h3>No houses have been posted here yet</h3>
              <p>Be the first to add a property for house seekers to browse.</p>
              <a href="./post-house.html">List your property</a>
            </div>
          ) : (
            <div className="property-listings-grid">
              {listings.map((listing) => {
                const isForSale = listing.listingType === "sale";
                const amount = listing.amount ?? listing.rent;
                const location = [listing.town, listing.lga, listing.state]
                  .filter(Boolean)
                  .join(", ");

                return (
                  <article className="property-listing-card" key={listing.id}>
                    <div className="property-listing-photo">
                      {listing.photo ? (
                        <img
                          src={listing.photo}
                          alt={listing.title}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <span>No photo available</span>
                      )}
                    </div>
                    <div className="property-listing-content">
                      <span className="property-listing-type">{listing.houseType}</span>
                      <span className="property-listing-type">
                        {isForSale ? "For Sale" : "For Rent"}
                      </span>
                      <h3>{listing.title}</h3>
                      {Number.isFinite(amount) && (
                        <p className="property-listing-price">
                          ₦{new Intl.NumberFormat("en-NG").format(amount)}
                          {!isForSale && listing.paymentPeriod && (
                            <span> / {listing.paymentPeriod}</span>
                          )}
                        </p>
                      )}
                      {location && (
                        <p className="property-listing-location">{location}</p>
                      )}
                      {listing.description && (
                        <p className="property-listing-description">
                          {listing.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="artisan-services home-artisan-services" aria-labelledby="home-artisan-services-heading">
        <div className="artisan-section-heading">
          <p className="artisan-eyebrow">Find skilled help</p>
          <h2 id="home-artisan-services-heading">Artisans &amp; Services</h2>
          <p>Browse registered professionals and their details, organized by trade.</p>
        </div>

        <div className="artisan-service-grid">
          {ARTISAN_SERVICES.map((service) => (
            <article className="artisan-service-card" key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>

        <div className="home-artisan-link">
          <a className="property-listings-post-link" href="./artisans.html">
            Browse by Trade
          </a>
        </div>
      </section>

      <section className="verification-overview" aria-labelledby="verification-heading">
        <div className="verification-overview-header">
          <p className="verification-eyebrow">Safer house hunting</p>
          <h2 id="verification-heading">Know what each verification tag means</h2>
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

      </section>

      <main id="why-page">
        <section className="why">
          <div className="why-content why-reasons">
            <h2>Why Choose RentNaija?</h2>
            <ul className="why-writeup">
              <li>Easy property discovery.</li>
              <li>Accommodation across Nigeria.</li>
              <li>Different options for different budgets.</li>
              <li>Convenient property listings.</li>
              <li>Access to landlords and property agents.</li>
              <li>A simpler house-hunting experience.</li>
            </ul>
          </div>

          <div className="why-content why-mission">
            <h2>Our Mission</h2>
            <p className="why-writeup">
              To help people across Nigeria find and secure comfortable rental homes by
              connecting house seekers with landlords and property agents.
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