import { useEffect, useState } from "react";
import SiteNavigation from "./site-navigation.jsx";
import {
  deletePropertyListing,
  getPropertyListings,
} from "../data/property-listings.js";

function ListerDashboard() {
  const [listings, setListings] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [confirmingId, setConfirmingId] = useState("");

  useEffect(() => {
    function loadListings() {
      try {
        setListings(getPropertyListings());
        setLoadError("");
      } catch (error) {
        setLoadError(
          error instanceof Error
            ? error.message
            : "Your listings could not be loaded from this browser."
        );
      }
    }

    loadListings();
    window.addEventListener("storage", loadListings);
    return () => window.removeEventListener("storage", loadListings);
  }, []);

  function handleDelete(id) {
    try {
      setListings(deletePropertyListing(id));
      setConfirmingId("");
      setActionError("");
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "This listing could not be deleted."
      );
    }
  }

  return (
    <>
      <SiteNavigation />

      <main className="lister-dashboard-page">
        <div className="lister-dashboard-container">
          <header className="lister-dashboard-header">
            <div>
              <p className="lister-dashboard-eyebrow">Property manager</p>
              <h1>Listings</h1>
              <p>Review, edit, or remove properties posted from this browser.</p>
            </div>
            <a className="lister-dashboard-add" href="./post-house.html">
              Post another house
            </a>
          </header>

          <p className="lister-dashboard-notice" role="note">
            This local dashboard has no sign-in and saves listings only in this browser.
            It is not private on a shared device and does not sync to other visitors.
          </p>

          {loadError && <p className="lister-dashboard-error" role="alert">{loadError}</p>}
          {actionError && <p className="lister-dashboard-error" role="alert">{actionError}</p>}

          {loadError ? null : listings.length === 0 ? (
            <section className="lister-dashboard-empty">
              <h2>No houses posted yet</h2>
              <p>Add a property to manage it here.</p>
              <a className="lister-dashboard-add" href="./post-house.html">
                Post your first house
              </a>
            </section>
          ) : (
            <section className="lister-dashboard-list" aria-label="Your property listings">
              {listings.map((listing) => (
                <article className="lister-listing-card" key={listing.id}>
                  {listing.photo ? (
                    <img className="lister-listing-photo" src={listing.photo} alt={listing.title} />
                  ) : (
                    <div className="lister-listing-photo lister-listing-photo-empty">
                      No photo
                    </div>
                  )}
                  <div className="lister-listing-content">
                    <span className="property-listing-type">{listing.houseType}</span>
                    <span className="property-listing-type">
                      {listing.listingType === "sale" ? "For Sale" : "For Rent"}
                    </span>
                    <h2>{listing.title}</h2>
                    <p className="lister-listing-price">
                      ₦{new Intl.NumberFormat("en-NG").format(listing.amount ?? listing.rent)}
                      {listing.listingType !== "sale" && (
                        <span> / {listing.paymentPeriod}</span>
                      )}
                    </p>
                    <p>{listing.town}, {listing.lga}, {listing.state}</p>
                    <p>{listing.description}</p>
                    <p className="lister-listing-contact">
                      {listing.contactName} · {listing.role} · {listing.phone}
                    </p>
                    <div className="lister-listing-actions">
                      <a href={`./post-house.html?edit=${encodeURIComponent(listing.id)}`}>
                        Edit listing
                      </a>
                      {confirmingId === listing.id ? (
                        <div className="lister-delete-confirm">
                          <span>Delete this listing?</span>
                          <button type="button" onClick={() => handleDelete(listing.id)}>
                            Confirm
                          </button>
                          <button type="button" onClick={() => setConfirmingId("")}>
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="lister-listing-delete"
                          onClick={() => setConfirmingId(listing.id)}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </section>
          )}
        </div>
      </main>
    </>
  );
}

export default ListerDashboard;
