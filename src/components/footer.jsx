function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h2>RentNaija</h2>
            <p>
              Your Home. Your Choice. Your Location. Helping Nigerians find affordable
              and comfortable accommodation across Nigeria.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="./index.html#home">Home</a></li>
              <li><a href="./post-house.html">Post a House</a></li>
              <li><a href="./artisans.html">Artisan Services</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="./create-account.html">Create Account</a></li>
              <li><a href="./login.html">Login</a></li>
            </ul>
          </div>

          <section className="footer-contact" id="contact">
            <h3>Contact Us</h3>
            <p>Facebook: <a href="#" target="_blank" rel="noopener noreferrer">Visit Our Page</a></p>
            <p>LinkedIn: <a href="#">Connect With Us</a></p>
            <p>
              Email: <a href="mailto:info@rentnaija.com">info@rentnaija.com</a>
            </p>
          </section>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 RentNaija. All Rights Reserved.</p>
          <p>Designed for Nigerians at home and abroad. Built for Convenience.</p>
        </div>
      </footer>
    </>
  )
}

export default Footer;