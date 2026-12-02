import { useState } from "react";
import LocationSelectors from "./location-selectors.jsx";
import SiteNavigation from "./site-navigation.jsx";
import transactionsImage from "../assets/transactions.png";
import joyfulFamilyImage from "../assets/image.jsx/Joyful Family Tablet Time.png";
import {
  getPropertyListings,
  prepareListingPhoto,
  savePropertyListing,
  updatePropertyListing,
} from "../data/property-listings.js";

const HOUSE_TYPES = [
  "One-Bedroom Apartment",
  "Two-Bedroom Apartment",
  "Three-Bedroom Apartment",
  "Duplex",
  "Shared Apartment",
  "Shop or Office",
];

function getEditingState() {
  const id = new URLSearchParams(window.location.search).get("edit") || "";
  if (!id) {
    return { id, listing: null, error: "" };
  }

  try {
    const listing = getPropertyListings().find((property) => property.id === id);
    return listing
      ? { id, listing, error: "" }
      : { id, listing: null, error: "That listing could not be found in this browser." };
  } catch (error) {
    return {
      id,
      listing: null,
      error: error instanceof Error
        ? error.message
        : "That listing could not be loaded from this browser.",
    };
  }
}

function PostHouse() {
  const [editState] = useState(getEditingState);
  const editingListing = editState.listing;
  const [listingType, setListingType] = useState(
    editingListing ? editingListing.listingType || "rent" : ""
  );
  const [listingAmount, setListingAmount] = useState(
    String(editingListing?.amount ?? editingListing?.rent ?? "")
  );
  const [formMessage, setFormMessage] = useState(editState.error);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(Boolean(editState.error));

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    setFormMessage("");

    const formData = new FormData(event.currentTarget);
    const photoFile = formData.get("photos");

    try {
      const photo = photoFile instanceof File && photoFile.size > 0
        ? await prepareListingPhoto(photoFile)
        : editingListing?.photo || "";
      const selectedListingType = formData.get("listing_type");

      const property = {
        title: formData.get("house_title"),
        houseType: formData.get("house_type"),
        listingType: selectedListingType,
        condition: formData.get("condition"),
        amount: Number(formData.get("amount")),
        paymentPeriod: selectedListingType === "rent" ? formData.get("period") : "",
        cautionFee: selectedListingType === "rent"
          ? Number(formData.get("caution_fee") || 0)
          : 0,
        state: formData.get("state"),
        lga: formData.get("lga"),
        town: formData.get("town"),
        address: formData.get("address"),
        description: formData.get("description"),
        facilities: formData.getAll("facilities"),
        photo,
        contactName: formData.get("contact_name"),
        role: formData.get("role"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        inspectionMethod: formData.get("inspection_method"),
      };

      if (editingListing) {
        updatePropertyListing(editingListing.id, property);
      } else {
        savePropertyListing(property);
      }

      window.location.assign("./lister-dashboard.html");
    } catch (error) {
      setSubmitError(true);
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Your property could not be saved in this browser."
      );
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <SiteNavigation />

      <header
        className="page-header"
        style={{ backgroundImage: `linear-gradient(rgba(4, 43, 31, 0.42), rgba(8, 115, 75, 0.46)), url("${transactionsImage}")` }}
      >
        <h1>{editingListing ? "Edit Your Property" : "Post Your Property"}</h1>
        <p>Create, update, and manage properties for sale or rent from this browser.</p>
      </header>

      <main
        className="form-container"
        style={{
          backgroundImage: `linear-gradient(rgba(245, 248, 252, 0.38), rgba(234, 242, 237, 0.44)), url("${joyfulFamilyImage}")`,
        }}
      >
        {editState.id && !editingListing ? (
          <div className="form-load-error" role="alert">
            <p>{formMessage}</p>
            <a href="./lister-dashboard.html">Return to Listings</a>
          </div>
        ) : (
        <form id="postPropertyForm" action="#" method="post" encType="multipart/form-data" onSubmit={handleSubmit}>
          <section className="form-section">
            <h2>1. House Information</h2>
            <p className="section-description">Enter the basic details of your property.</p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="house-title">House Title *</label>
                <input type="text" id="house-title" name="house_title" placeholder="e.g. Comfortable 2-bedroom apartment" defaultValue={editingListing?.title || ""} required />
              </div>

              <div className="form-group">
                <label htmlFor="house-type">House Type *</label>
                <select
                  id="house-type"
                  name="house_type"
                  defaultValue={HOUSE_TYPES.includes(editingListing?.houseType) ? editingListing.houseType : ""}
                  required
                >
                  <option value="">Select house type</option>
                  {HOUSE_TYPES.map((houseType) => (
                    <option key={houseType}>{houseType}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="listing-type">Listing Purpose *</label>
                <select
                  id="listing-type"
                  name="listing_type"
                  value={listingType}
                  onChange={(event) => {
                    setListingType(event.target.value);
                    setListingAmount("");
                  }}
                  required
                >
                  <option value="">Select sale or rent</option>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="condition">Property Condition *</label>
                <select id="condition" name="condition" defaultValue={editingListing?.condition || ""} required>
                  <option value="">Select condition</option>
                  <option>Newly Built</option>
                  <option>Newly Renovated</option>
                  <option>Fairly Used</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="amount">{listingType === "sale" ? "Sale Price" : "Rent Amount"} (₦) *</label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  min="1"
                  placeholder={listingType === "sale" ? "Enter sale price" : "Enter rent amount"}
                  value={listingAmount}
                  onChange={(event) => setListingAmount(event.target.value)}
                  required
                />
              </div>

              {listingType === "rent" && (
                <>
                  <div className="form-group">
                    <label htmlFor="period">Payment Period *</label>
                    <select id="period" name="period" defaultValue={editingListing?.paymentPeriod || ""} required>
                      <option value="">Select payment period</option>
                      <option>Per Month</option>
                      <option>Per 6 Months</option>
                      <option>Per Year</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="caution">Caution Fee (₦)</label>
                    <input type="number" id="caution" name="caution_fee" min="0" placeholder="Enter caution fee" defaultValue={editingListing?.cautionFee ?? ""} />
                  </div>
                </>
              )}

            </div>
          </section>

          <section className="form-section">
            <h2>2. Property Location</h2>
            <p className="section-description">Tell house seekers where your property is located.</p>

            <div className="form-grid">
              <LocationSelectors
                idPrefix="property"
                asFormFields
                initialState={editingListing?.state || ""}
                initialLga={editingListing?.lga || ""}
              />

              <div className="form-group">
                <label htmlFor="town">Town or Community *</label>
                <input type="text" id="town" name="town" placeholder="Enter town or community" defaultValue={editingListing?.town || ""} required />
              </div>

              <div className="form-group">
                <label htmlFor="address">Street or Area *</label>
                <input type="text" id="address" name="address" placeholder="Enter street or area" defaultValue={editingListing?.address || ""} required />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>3. Description and Facilities</h2>

            <div className="form-group">
              <label htmlFor="description">House Description *</label>
              <textarea id="description" name="description" rows="5" placeholder="Describe the rooms, kitchen, bathroom, water supply, security, and other features..." defaultValue={editingListing?.description || ""} required></textarea>
            </div>

            <p className="field-label">Available Facilities</p>

            <div className="facilities-grid">
              <label><input type="checkbox" name="facilities" value="Water" defaultChecked={editingListing?.facilities?.includes("Water")} /> Water Supply</label>
              <label><input type="checkbox" name="facilities" value="Electricity" defaultChecked={editingListing?.facilities?.includes("Electricity")} /> Electricity</label>
              <label><input type="checkbox" name="facilities" value="Security" defaultChecked={editingListing?.facilities?.includes("Security")} /> Security</label>
              <label><input type="checkbox" name="facilities" value="Parking" defaultChecked={editingListing?.facilities?.includes("Parking")} /> Parking Space</label>
              <label><input type="checkbox" name="facilities" value="Kitchen" defaultChecked={editingListing?.facilities?.includes("Kitchen")} /> Kitchen</label>
              <label><input type="checkbox" name="facilities" value="Bathroom" defaultChecked={editingListing?.facilities?.includes("Bathroom")} /> Private Bathroom</label>
              <label><input type="checkbox" name="facilities" value="Wardrobe" defaultChecked={editingListing?.facilities?.includes("Wardrobe")} /> Wardrobe</label>
              <label><input type="checkbox" name="facilities" value="Internet" defaultChecked={editingListing?.facilities?.includes("Internet")} /> Internet Access</label>
            </div>
          </section>

          <section className="form-section">
            <h2>4. Upload House Photos</h2>
            <p className="section-description">Choose clear pictures of the exterior and interior.</p>
            <div className="upload-box">
              <div className="upload-icon">📷</div>
              <label htmlFor="photos">Choose a Cover Photo</label>
              <input type="file" id="photos" name="photos" accept="image/*" />
              <p>{editingListing?.photo ? "Your current photo will stay unless you choose a replacement." : "Your cover photo is resized before it is saved on this browser."}</p>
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
                <input type="radio" name="inspection_method" value="physical" defaultChecked={editingListing?.inspectionMethod === "physical"} required />
                <span>
                  <strong>Physical inspection</strong>
                  <small>Request an on-site property check.</small>
                </span>
              </label>
              <label className="inspection-option">
                <input type="radio" name="inspection_method" value="virtual" defaultChecked={editingListing?.inspectionMethod === "virtual"} required />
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
                <input type="text" id="contact-name" name="contact_name" placeholder="Enter your full name" defaultValue={editingListing?.contactName || ""} required />
              </div>

              <div className="form-group">
                <label htmlFor="role">You Are a *</label>
                <select id="role" name="role" defaultValue={editingListing?.role || ""} required>
                  <option value="">Select your role</option>
                  <option>Property Owner</option>
                  <option>Real Estate Agent</option>
                  <option>Property Manager</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input type="tel" id="phone" name="phone" placeholder="e.g. 08012345678" defaultValue={editingListing?.phone || ""} required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="example@email.com" defaultValue={editingListing?.email || ""} />
              </div>
            </div>
          </section>

          <div className="agreement">
            <label>
              <input type="checkbox" name="confirmation" defaultChecked={Boolean(editingListing)} required />
              I confirm that the information provided is accurate and that I am authorized to advertise this property.
            </label>
          </div>

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting
              ? "Saving Property..."
              : editingListing
                ? "Save Changes"
                : "Submit Property"}
          </button>

          {formMessage && (
            <p
              id="propertyMessage"
              className={`form-message${submitError ? " is-error" : ""}`}
              role={submitError ? "alert" : "status"}
            >
              {formMessage}
            </p>
          )}
        </form>
        )}
      </main>
    </>
  )
}
export default PostHouse;