import React from "react";
import "./App.css";

const PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Wireless Headphones",
    category: "Audio",
    price: 79.99,
    rating: 4.7,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
  },
  {
    id: 2,
    name: "Everyday Canvas Tote",
    category: "Accessories",
    price: 34.0,
    rating: 4.5,
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
  },
  {
    id: 3,
    name: "Classic Running Sneakers",
    category: "Footwear",
    price: 94.5,
    rating: 4.8,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
  },
  {
    id: 4,
    name: "Ceramic Pour-Over Mug",
    category: "Home",
    price: 22.0,
    rating: 4.6,
    badge: null,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80",
  },
];

const CATEGORIES = ["All", "Audio", "Footwear", "Accessories", "Home"];

export default function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#" className="brand">
            ShopStack
          </a>
          <nav className="nav-links">
            <a href="#products">Shop</a>
            <a href="#categories">Categories</a>
            <a href="#about">About</a>
          </nav>
          <button className="cart-btn" type="button">
            Cart (0)
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-inner">
          <span className="eyebrow">New Season Drop</span>
          <h1>Everyday essentials, built to last.</h1>
          <p>
            Discover clean design, reliable quality, and fast delivery on our
            latest curated picks.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn-primary">
              Shop Now
            </a>
            <a href="#categories" className="btn-secondary">
              Browse Categories
            </a>
          </div>
        </div>
      </section>

      {/* Category Chips */}
      <section id="categories" className="container categories">
        {CATEGORIES.map((category, index) => (
          <button
            key={category}
            type="button"
            className={`chip ${index === 0 ? "chip-active" : ""}`}
          >
            {category}
          </button>
        ))}
      </section>

      {/* Product Grid */}
      <main id="products" className="container section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <span className="count">{PRODUCTS.length} items</span>
        </div>

        <div className="product-grid">
          {PRODUCTS.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-image-wrap">
                {product.badge && (
                  <span className="badge">{product.badge}</span>
                )}
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-body">
                <div className="product-meta">
                  <span>{product.category}</span>
                  <span>★ {product.rating}</span>
                </div>
                <h3>{product.name}</h3>
                <div className="product-footer">
                  <span className="price">${product.price.toFixed(2)}</span>
                  <button type="button" className="btn-add">
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer id="about" className="footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} ShopStack. Static React storefront
            starter.
          </p>
        </div>
      </footer>
    </div>
  );
}
