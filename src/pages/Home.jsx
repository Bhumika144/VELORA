
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

import "../styles/home.css";

const collections = [
  {
    name: "The Everyday Edit",
    category: "EFFORTLESS ESSENTIALS",
    image: "photo-1483985988355-763728e1935b",
  },
  {
    name: "Modern Classics",
    category: "TIMELESS SILHOUETTES",
    image: "photo-1490481651871-ab68de25d43d",
  },
  {
    name: "Accessories",
    category: "THE FINISHING TOUCH",
    image: "photo-1492707892479-7bc8d5a4ee93",
  },
];

const products = [
  {
    name: "The Classic Blazer",
    type: "Tailored Collection",
    price: 2499,
    oldPrice: 3299,
    image: "photo-1591047139829-d91aecb6caea",
  },
  {
    name: "Everyday Tote",
    type: "Essential Accessories",
    price: 1499,
    oldPrice: 1899,
    image: "photo-1548036328-c9fa89d128fa",
  },
  {
    name: "Linen Co-ord Set",
    type: "Summer Edit",
    price: 2199,
    oldPrice: 2799,
    image: "photo-1539109136881-3be0616acf4b",
  },
  {
    name: "The Minimal Heels",
    type: "Modern Footwear",
    price: 1899,
    oldPrice: 2399,
    image: "photo-1543163521-1bf539c55dd2",
  },
];

function photo(id, width = 900) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (productName) => {
    setWishlist((current) =>
      current.includes(productName)
        ? current.filter((item) => item !== productName)
        : [...current, productName]
    );
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="home-page">
      {/* Announcement bar */}
      <div className="announcement">
        A LITTLE SOMETHING FOR YOUR WARDROBE
        <span>FREE DELIVERY ABOVE ₹999</span>
      </div>

      {/* Navigation */}
      <header className="navbar">
        <button
          type="button"
          className="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#collections" onClick={closeMenu}>COLLECTIONS</a>
          <a href="#new-arrivals" onClick={closeMenu}>NEW ARRIVALS</a>
          <a href="#about" onClick={closeMenu}>OUR STORY</a>

          <Link to="/login" onClick={closeMenu} className="mobile-account">
            MY ACCOUNT
          </Link>
        </nav>

        <Link to="/" className="brand-logo" onClick={closeMenu}>
          VÉLORA<span>.</span>
          <small>STYLE IS A FEELING</small>
        </Link>

        <div className="nav-actions">
          <Link to="/login" className="account-link">
            ACCOUNT
          </Link>

          <Link to="/bag" className="bag-link" aria-label="Shopping bag">
            <ShoppingBag size={20} />
            <span className="bag-count">0</span>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-image">
          <img
            src={photo("photo-1539109136881-3be0616acf4b", 1600)}
            alt="Vélora contemporary fashion collection"
          />
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="eyebrow">THE NEW SEASON / 2026</span>

          <h1>
            Wear your
            <br />
            <em>own story.</em>
          </h1>

          <p>
            Thoughtfully chosen pieces. Timeless silhouettes.
            A wardrobe that feels like you.
          </p>

          <div className="hero-buttons">
            <Link to="/signup" className="primary-btn">
              DISCOVER YOUR STYLE
              <ArrowRight size={17} />
            </Link>

            <a href="#collections" className="text-btn">
              EXPLORE COLLECTION
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="hero-caption">
          <span>01 / THE ART OF EVERYDAY DRESSING</span>
          <span>MADE FOR YOUR MOMENTS</span>
        </div>
      </section>

      {/* Brand statement */}
      <section className="brand-statement" id="about">
        <span className="eyebrow">MORE THAN JUST FASHION</span>

        <h2>
          Less, but <em>better.</em>
          <br />
          Always, but <em>you.</em>
        </h2>

        <p>
          We believe great style isn't about having more.
          It's about finding the pieces that feel right,
          last longer and tell your story.
        </p>

        <span className="statement-decoration">V</span>
      </section>

      {/* Collections */}
      <section className="collections-section" id="collections">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>
              Find your <em>mood.</em>
            </h2>
          </div>

          <Link to="/dashboard" className="view-link">
            VIEW ALL COLLECTIONS
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="collection-grid">
          {collections.map((item, index) => (
            <Link
              to="/dashboard"
              className="collection-card"
              key={item.name}
            >
              <div className="collection-image">
                <img src={photo(item.image)} alt={item.name} />

                <span className="collection-number">
                  0{index + 1}
                </span>

                <span className="collection-arrow">
                  <ArrowUpRight size={21} />
                </span>
              </div>

              <span className="eyebrow">{item.category}</span>
              <h3>{item.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="arrivals-section" id="new-arrivals">
        <div className="section-heading">
          <div>
            <span className="eyebrow">JUST LANDED</span>
            <h2>
              New <em>favourites.</em>
            </h2>
          </div>

          <Link to="/dashboard" className="view-link">
            SHOP ALL
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            const isWishlisted = wishlist.includes(product.name);

            return (
              <div className="product-card" key={product.name}>
                <Link
                  to="/dashboard"
                  className="product-image"
                  aria-label={`View ${product.name}`}
                >
                  <img
                    src={photo(product.image)}
                    alt={product.name}
                  />

                  <span className="new-label">NEW IN</span>
                </Link>

                <button
                  type="button"
                  className={`wishlist-btn ${
                    isWishlisted ? "wishlisted" : ""
                  }`}
                  aria-label={
                    isWishlisted
                      ? `Remove ${product.name} from wishlist`
                      : `Add ${product.name} to wishlist`
                  }
                  aria-pressed={isWishlisted}
                  onClick={() => toggleWishlist(product.name)}
                >
                  <Heart
                    size={19}
                    fill={isWishlisted ? "currentColor" : "none"}
                  />
                </button>

                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.type}</p>
                  </div>

                  <div className="product-price">
                    <strong>
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>

                    <del>
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </del>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial banner */}
      <section className="editorial">
        <img
          src={photo("photo-1529139574466-a303027c1d8b", 1600)}
          alt="Vélora fashion editorial"
        />

        <div className="editorial-shade"></div>

        <div className="editorial-content">
          <span className="eyebrow">THE VÉLORA PHILOSOPHY</span>

          <h2>
            Confidence is
            <br />
            <em>always in style.</em>
          </h2>

          <Link to="/dashboard" className="primary-btn">
            FIND YOUR LOOK
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <span className="eyebrow">A NOTE FROM US</span>

        <h2>
          Good things look
          <br />
          <em>better together.</em>
        </h2>

        <p>
          Discover new arrivals, style inspiration and little surprises.
        </p>

        <Link to="/signup" className="primary-btn">
          JOIN THE VÉLORA CLUB
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand-logo">
              VÉLORA<span>.</span>
              <small>STYLE IS A FEELING</small>
            </Link>

            <p>Wear what feels like you.</p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <Link to="/dashboard">Shop all</Link>
            <a href="#collections">Collections</a>
            <a href="#new-arrivals">New arrivals</a>
          </div>

          <div className="footer-column">
            <h4>YOUR ACCOUNT</h4>
            <Link to="/login">Login</Link>
            <Link to="/signup">Create account</Link>
            <Link to="/bag">Shopping bag</Link>
          </div>

          <div className="footer-column">
            <h4>NEED HELP?</h4>
            <a href="mailto:hello@velora.example">Contact us</a>
            <a href="#about">Our story</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 VÉLORA. ALL RIGHTS RESERVED.</span>
          <span>MADE WITH ♥ BY BHUMIKA</span>
          <span>MADE FOR EVERY VERSION OF YOU.</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;
