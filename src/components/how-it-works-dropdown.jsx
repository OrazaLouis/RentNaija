function HowItWorksDropdown() {
  return (
    <details className="nav-dropdown">
      <summary className="nav-dropdown-trigger">How It Works</summary>
      <div className="nav-dropdown-panel how-dropdown-panel">
        <h2>How RentNaija Works</h2>
        <ol className="how-dropdown-steps">
          <li>
            <strong>Choose Your Location</strong>
            <span>Select your preferred state, city or neighbourhood.</span>
          </li>
          <li>
            <strong>Explore Properties</strong>
            <span>Browse available houses and accommodation.</span>
          </li>
          <li>
            <strong>Compare Options</strong>
            <span>Check prices, facilities, pictures and locations.</span>
          </li>
          <li>
            <strong>Contact the Lister</strong>
            <span>Reach out to arrange a property inspection.</span>
          </li>
          <li>
            <strong>Find Your Home</strong>
            <span>Choose a home that fits your needs and budget.</span>
          </li>
        </ol>
      </div>
    </details>
  );
}

export default HowItWorksDropdown;
