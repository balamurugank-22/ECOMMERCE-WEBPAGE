import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">✨ New Collection 2026</div>
          <h1>Welcome to <span>Balee Store</span></h1>
          <p>Best products at affordable prices. Shop now and enjoy a seamless experience.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn-primary">Shop Now →</Link>
            <Link to="/about" className="btn-outline">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🚚</div>
            <div className="feature-info">
              <h4>Free Shipping</h4>
              <p>On orders above ₹499</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔄</div>
            <div className="feature-info">
              <h4>Easy Returns</h4>
              <p>30-day return policy</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔒</div>
            <div className="feature-info">
              <h4>Secure Payment</h4>
              <p>100% protected checkout</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💬</div>
            <div className="feature-info">
              <h4>24/7 Support</h4>
              <p>We're here to help</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;