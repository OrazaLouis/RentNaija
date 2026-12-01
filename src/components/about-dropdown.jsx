function AboutDropdown() {
  return (
    <details className="nav-dropdown">
      <summary className="nav-dropdown-trigger">About Us</summary>
      <div className="nav-dropdown-panel">
        <h2>About Us</h2>
        <p>
          We connect house seekers with landlords, property owners and agents,
          helping Nigerians discover accommodation that suits their lifestyle,
          preferred location and budget.
        </p>
        <p className="about-dropdown-mission">
          <strong>Our mission:</strong> To make finding affordable, comfortable
          and suitable accommodation easier, faster and more accessible to
          everyone across Nigeria.
        </p>
      </div>
    </details>
  );
}

export default AboutDropdown;
