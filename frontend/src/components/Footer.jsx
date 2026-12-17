
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Sri Venkateswara Bakery</h2>
          <p>
            Freshly baked happiness for every occasion.
            Made with love, served with care.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Phone: +91 XXXXX XXXXX</p>
          <p>Email: info@svbakery.com</p>
          <p>Freshness delivered with love.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Sri Venkateswara Bakery. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
