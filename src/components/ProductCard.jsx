function ProductCard(props) {
  return (
    <div className="card">
      <div className="card-image">
        <button className="card-wishlist" title="Add to Wishlist">♡</button>
        <img src={props.image} alt={props.name} />
      </div>
      <div className="card-body">
        <p className="card-category">{props.category || "General"}</p>
        <h3>{props.name}</h3>
        <div className="card-rating">
          <span className="stars">★★★★★</span>
          <span className="count">(128)</span>
        </div>
        <div className="card-footer">
          <span className="price">
            <span className="price-currency">₹</span>{props.price}
          </span>
          <button className="card-cart-btn" title="Add to Cart">🛒</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;