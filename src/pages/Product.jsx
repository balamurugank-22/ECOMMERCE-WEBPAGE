import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchProducts() {
    try {
      const data = await fetch("http://localhost:2000/getproducts");
      const response = await data.json();
      setProducts(response);
      console.log(response);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section className="products-section">
      <div className="section-header">
        <p className="section-subtitle">Our Collection</p>
        <h2 className="section-title">All Products</h2>
      </div>

      {loading ? (
        <div className="loading-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div className="skeleton-card" key={i}>
              <div className="skeleton-image"></div>
              <div className="skeleton-body">
                <div className="skeleton-line short"></div>
                <div className="skeleton-line"></div>
                <div className="skeleton-line price"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="products">
          {products.map((item) => (
            <ProductCard
              key={item._id || item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              category={item.category}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Product;