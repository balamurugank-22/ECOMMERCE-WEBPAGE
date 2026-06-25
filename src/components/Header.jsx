import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar">
      <h1 className="logo">🛒 Balee Store</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Header;