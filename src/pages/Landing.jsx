
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  UserRound,
} from "lucide-react";

import "../styles/Landing.css";

const collections = [
  {
    number: "01",
    name: "Everyday Essentials",
    description: "Effortless pieces for every day.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    name: "Modern Classics",
    description: "Timeless silhouettes, reimagined.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    name: "Statement Pieces",
    description: "Styles that speak for themselves.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
  },
];

const products = [
  {
    name: "The Everyday Edit",
    category: "CASUAL COLLECTION",
    price: "₹1,899",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "The Classic Statement",
    category: "NEW SEASON",
    price: "₹2,499",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "The Soft Elegance",
    category: "EDITOR'S PICK",
    price: "₹2,199",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "The Modern Muse",
    category: "LIMITED EDITION",
    price: "₹2,799",
    image:
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=700&q=85",
  },
];

function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const goToPage = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);

    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openInstagram = () => {
    window.open(
      "https://www.instagram.com/",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="landing-page">
      {/* Announcement bar */}
      <div className="announcement-bar">
        DISCOVER YOUR STYLE — EXPLORE THE VÉLORA COLLECTION
      </div>

      {/* Header */}
      <header className="landing-header">
        <nav className="main-navigation">
          <button
            type="button"
            onClick={() => scrollToSection("collections")}
          >
            COLLECTIONS
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("new-arrivals")}
          >
            NEW ARRIVALS
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("our-story")}
          >
            OUR STORY
          </button>
        </nav>

        <button
          type="button"
          className="brand-logo"
          onClick={() => scrollToSection("top")}
          aria-label="Vélora home"
        >
          VÉLORA<span>.</span>
        </button>

        <div className="header-actions">
          <button
            type="button"
            className="account-button"
            onClick={() => goToPage("/login")}
          >
            <UserRound size={17} />
            ACCOUNT
          </button>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <button
              type="button"
              onClick={() => scrollToSection("collections")}
            >
              Collections
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("new-arrivals")}
            >
              New Arrivals
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("our-story")}
            >
              Our Story
            </button>

            <button
              type="button"
              onClick={() => goToPage("/login")}
            >
              Account
            </button>
          </div>
        )}
      </header>

      {/* Hero section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="section-eyebrow">
            THE ART OF EVERYDAY ELEGANCE
          </p>

          <h1>
            Wear your
            <br />
            own <em>story.</em>
          </h1>

          <p className="hero-description">
            Discover thoughtfully curated fashion that celebrates
            individuality, confidence and effortless style.
          </p>

          <div className="hero-buttons">
            <button
              type="button"
              className="primary-button"
              onClick={() => scrollToSection("collections")}
            >
              EXPLORE COLLECTION
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => scrollToSection("our-story")}
            >
              DISCOVER YOUR STYLE
            </button>
          </div>

          <div className="hero-note">
            <span className="hero-note-line"></span>
            STYLE THAT FEELS LIKE YOU
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90"
            alt="Elegant contemporary fashion collection"
            className="hero-image"
          />

          <div className="hero-image-caption">
            <span>VÉLORA COLLECTION</span>
            <span>01 / 04</span>
          </div>
        </div>
      </section>

      {/* Brand values */}
      <section className="brand-values">
        <div>
          <span>01</span>
          <p>THOUGHTFULLY CURATED</p>
        </div>

        <div>
          <span>02</span>
          <p>EFFORTLESSLY ELEGANT</p>
        </div>

        <div>
          <span>03</span>
          <p>MADE FOR YOUR MOMENTS</p>
        </div>
      </section>

      {/* Collections */}
      <section className="collections-section" id="collections">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">FIND YOUR EXPRESSION</p>
            <h2>Explore our collections<span>.</span></h2>
          </div>

          <p className="section-heading-description">
            Pieces that complement your personality and make every
            moment feel special.
          </p>
        </div>

        <div className="collections-grid">
          {collections.map((item) => (
            <button
              type="button"
              className="collection-card"
              key={item.number}
              onClick={() => goToPage("/signup")}
            >
              <div className="collection-image-wrapper">
                <img src={item.image} alt={item.name} />

                <span className="collection-number">
                  {item.number}
                </span>

                <span className="collection-arrow">
                  <ArrowUpRight size={21} />
                </span>
              </div>

              <div className="collection-info">
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <ArrowRight size={19} />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="new-arrivals-section" id="new-arrivals">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">JUST ARRIVED</p>
            <h2>New season, new stories<span>.</span></h2>
          </div>

          <button
            type="button"
            className="view-all-button"
            onClick={() => goToPage("/signup")}
          >
            VIEW ALL
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <button
              type="button"
              className="product-card"
              key={product.name}
              onClick={() => goToPage("/signup")}
            >
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} />

                <span className="product-tag">DISCOVER</span>
              </div>

              <div className="product-info">
                <div>
                  <p className="product-category">{product.category}</p>
                  <h3>{product.name}</h3>
                </div>

                <span className="product-price">{product.price}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Our story */}
      <section className="story-section" id="our-story">
        <div className="story-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85"
            alt="Vélora fashion and lifestyle"
          />
        </div>

        <div className="story-content">
          <p className="section-eyebrow">A LITTLE ABOUT US</p>

          <h2>
            More than fashion.
            <br />
            A feeling of <em>you.</em>
          </h2>

          <p>
            At VÉLORA, we believe style is personal. It is found in
            the little details, the confidence you carry and the
            stories you choose to express.
          </p>

          <p>
            Our collections bring together modern aesthetics and
            timeless inspiration to make getting dressed feel
            effortless.
          </p>

          <button
            type="button"
            className="primary-button"
            onClick={() => goToPage("/signup")}
          >
            DISCOVER VÉLORA
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <button
              type="button"
              className="footer-logo"
              onClick={() => scrollToSection("top")}
            >
              VÉLORA<span>.</span>
            </button>

            <p>
              Wear what moves you.
              <br />
              Be who you are.
            </p>
          </div>

          <div className="footer-navigation">
            <p className="footer-heading">EXPLORE</p>

            <button
              type="button"
              onClick={() => scrollToSection("collections")}
            >
              Collections
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("new-arrivals")}
            >
              New Arrivals
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("our-story")}
            >
              Our Story
            </button>
          </div>

          <div className="footer-navigation">
            <p className="footer-heading">YOUR ACCOUNT</p>

            <button type="button" onClick={() => goToPage("/login")}>
              Login
            </button>

            <button type="button" onClick={() => goToPage("/signup")}>
              Create Account
            </button>

            <button type="button" onClick={openInstagram}>
              <span className="instagram-symbol" aria-hidden="true">
                ◎
              </span>
              Follow our world
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 VÉLORA. ALL RIGHTS RESERVED.</p>
          <p>MADE FOR YOUR EVERYDAY ELEGANCE.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
