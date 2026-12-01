import AboutDropdown from "./about-dropdown.jsx";
import HowItWorksDropdown from "./how-it-works-dropdown.jsx";
import LocationSelectors from "./location-selectors.jsx";

const artisanServices = [
  {
    name: "Plumbers",
    description: "Repairs, pipework, bathroom fittings, and water system installations.",
  },
  {
    name: "Electricians",
    description: "Electrical repairs, wiring, lighting, and power installations.",
  },
  {
    name: "Mechanics",
    description: "Vehicle maintenance, diagnostics, and mechanical repairs.",
  },
  {
    name: "Laundry & Dry Cleaning",
    description: "Laundry, ironing, and garment care for homes and businesses.",
  },
  {
    name: "Builders & Masons",
    description: "Construction, blockwork, renovations, and general building work.",
  },
  {
    name: "Architects",
    description: "Building plans, design advice, and project planning.",
  },
  {
    name: "Tilers",
    description: "Floor and wall tiling for kitchens, bathrooms, and living spaces.",
  },
  {
    name: "POP & Ceiling Workers",
    description: "POP ceilings, screeding, partitioning, and decorative finishes.",
  },
  {
    name: "Carpenters",
    description: "Furniture, cabinetry, doors, fittings, and woodwork repairs.",
  },
  {
    name: "Painters",
    description: "Interior and exterior painting, preparation, and finishing.",
  },
  {
    name: "Welders & Metal Workers",
    description: "Metal gates, security doors, frames, and fabrication.",
  },
  {
    name: "AC & Refrigeration Technicians",
    description: "Air conditioning and refrigeration installation and servicing.",
  },
];

function Artisans() {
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

      <header className="artisan-hero">
        <div className="artisan-hero-content">
          <p className="artisan-eyebrow">Skilled help for home and work</p>
          <h1>Find the right artisan for the job</h1>
          <p>
            Explore trades and services for repairs, construction, home care, and
            everyday projects across Nigeria.
          </p>
          <a className="artisan-primary-link" href="#artisan-services">
            Browse services
          </a>
        </div>
      </header>

      <main>
        <section className="artisan-services" id="artisan-services" aria-labelledby="artisan-services-heading">
          <div className="artisan-section-heading">
            <p className="artisan-eyebrow">Services directory</p>
            <h2 id="artisan-services-heading">Browse by trade</h2>
            <p>
              From plumbing and electrical work to laundry and carpentry, find the
              kind of professional your project needs.
            </p>
          </div>

          <div className="artisan-service-grid">
            {artisanServices.map((service) => (
              <article className="artisan-service-card" key={service.name}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>

          <p className="artisan-directory-notice" role="note">
            Artisan profiles, service requests, and bookings are not connected to a
            server yet. This page introduces the trades RentNaija plans to support.
          </p>
        </section>

        <section className="artisan-join">
          <div>
            <p className="artisan-eyebrow">Are you a skilled professional?</p>
            <h2>Join the RentNaija artisan community</h2>
            <p>
              Create an account and choose Artisan / Service Provider as your account
              type.
            </p>
          </div>
          <a className="artisan-primary-link" href="./create-account.html?role=artisan">
            Register as an artisan
          </a>
        </section>
      </main>
    </>
  );
}

export default Artisans;
