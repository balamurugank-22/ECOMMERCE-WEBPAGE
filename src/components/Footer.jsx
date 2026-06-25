import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h1 className="logo">🛒 Balee Store</h1>
          <p>
            Your premium destination for quality products at unbeatable prices.
            Shop with confidence and enjoy a seamless experience.
          </p>
          <div className="footer-social">
            <a href="#" className="social-link" title="Facebook">📘</a>
            <a href="#" className="social-link" title="Twitter">🐦</a>
            <a href="#" className="social-link" title="Instagram">📸</a>
            <a href="#" className="social-link" title="YouTube">🎬</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/products">All Products</Link></li>
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Best Sellers</a></li>
            <li><a href="#">Deals & Offers</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Balee Store. All rights reserved. Made with ❤️ in India.</p>
      </div>
    </footer>
  );
}

export default Footer;