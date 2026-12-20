
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  UserRound,
  LogOut,
  SlidersHorizontal,
  Star,
  ArrowRight,
  Check,
  X,
  Sparkles,
  Menu,
} from "lucide-react";

import products from "../data/products";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "../styles/dashboard.css";

const categories = ["All", "Clothing", "Bags", "Shoes", "Accessories"];

const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=750&q=85`;

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { addToCart, totalQuantity } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [addedProduct, setAddedProduct] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesPrice = product.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort, maxPrice]);

  const handleAdd = (product) => {
    const size = selectedSizes[product.id] || product.sizes[0];

    addToCart(product, size);
    setAddedProduct(product.id);

    setTimeout(() => {
      setAddedProduct(null);
    }, 1500);
  };

  const toggleWishlist = (id) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setMaxPrice(5000);
    setSort("featured");
  };

  const chooseCategory = (item) => {
    setCategory(item);
    setMobileMenu(false);
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="dashboard-page">
      {/* Announcement */}
      <div className="dash-announcement">
        <Sparkles size={13} />
        <span>
          FREE DELIVERY ON ORDERS ABOVE ₹999
        </span>
        <span className="announcement-divider">|</span>
        <span>A LITTLE LOVE FOR YOUR WARDROBE</span>
      </div>

      {/* Navbar */}
      <header className="dash-navbar">
        <Link to="/" className="dash-logo">
          VÉLORA<span>.</span>
        </Link>

        <nav className={`dash-nav-links ${mobileMenu ? "show" : ""}`}>
          <button onClick={() => chooseCategory("All")}>SHOP ALL</button>
          <button onClick={() => chooseCategory("Clothing")}>CLOTHING</button>
          <button onClick={() => chooseCategory("Bags")}>BAGS</button>
          <button onClick={() => chooseCategory("Shoes")}>SHOES</button>
          <button onClick={() => chooseCategory("Accessories")}>
            ACCESSORIES
          </button>

          <Link to="/orders" onClick={() => setMobileMenu(false)}>
            MY ORDERS
          </Link>
        </nav>

        <div className="dash-nav-actions">
          <div className="dash-user">
            <UserRound size={17} />
            <span>Hi, {user?.name?.split(" ")[0] || "Guest"}</span>
          </div>

          <Link to="/bag" className="dash-bag" aria-label="Shopping bag">
            <ShoppingBag size={21} />
            <span className="dash-bag-count">{totalQuantity}</span>
          </Link>

          <button
            className="dash-logout"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={17} />
            <span>Logout</span>
          </button>

          <button
            className="dash-mobile-toggle"
            onClick={() => setMobileMenu((open) => !open)}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="dash-hero">
        <div className="dash-hero-image" />

        <div className="dash-hero-content">
          <span className="dash-eyebrow">
            THE NEW SEASON COLLECTION
          </span>

          <h1>
            Your style.
            <br />
            <em>Your rules.</em>
          </h1>

          <p>
            Discover timeless essentials and statement pieces
            made for every version of you.
          </p>

          <button
            className="dash-hero-btn"
            onClick={() =>
              document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            EXPLORE COLLECTION
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="dash-hero-note">
          CURATED WITH LOVE · VÉLORA 2026
        </div>

        <div className="dash-hero-number">01 / 04</div>
      </section>

      {/* Benefits */}
      <section className="dash-benefits">
        <div>
          <Sparkles size={17} />
          <span>THOUGHTFULLY CURATED</span>
        </div>

        <div>
          <ShoppingBag size={17} />
          <span>FREE DELIVERY ABOVE ₹999</span>
        </div>

        <div>
          <Heart size={17} />
          <span>MADE FOR YOUR EVERYDAY</span>
        </div>
      </section>

      {/* Shop section */}
      <section className="dash-shop-section" id="shop">
        <div className="dash-section-title">
          <div>
            <span className="dash-eyebrow">
              YOUR NEXT FAVOURITES
            </span>

            <h2>
              Explore the <em>collection.</em>
            </h2>

            <p>
              Pieces you'll love, styles you'll live in.
            </p>
          </div>

          <div className="dash-product-count">
            <span>{filteredProducts.length.toString().padStart(2, "0")}</span>
            <small>PRODUCTS</small>
          </div>
        </div>

        {/* Search and sorting */}
        <div className="dash-toolbar">
          <div className="dash-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search your favourite styles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="dash-sort">
            <SlidersHorizontal size={17} />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Categories and price */}
        <div className="dash-filter-row">
          <div className="dash-categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="dash-price-filter">
            <label htmlFor="max-price">
              MAX PRICE: ₹{maxPrice.toLocaleString("en-IN")}
            </label>

            <input
              id="max-price"
              type="range"
              min="500"
              max="5000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Active filters */}
        {(search || category !== "All" || maxPrice !== 5000) && (
          <div className="dash-active-filters">
            <span>FILTERS APPLIED</span>

            <button onClick={clearFilters}>
              CLEAR ALL <X size={13} />
            </button>
          </div>
        )}

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className="dash-product-grid">
            {filteredProducts.map((product) => {
              const discount = Math.round(
                ((product.originalPrice - product.price) /
                  product.originalPrice) *
                  100
              );

              return (
                <article className="dash-product-card" key={product.id}>
                  <div className="dash-product-image">
                    <img
                      src={photo(product.image)}
                      alt={product.name}
                      loading="lazy"
                    />

                    {product.tag && (
                      <span className="dash-product-tag">
                        {product.tag}
                      </span>
                    )}

                    <button
                      className={`dash-wishlist ${
                        wishlist.includes(product.id) ? "liked" : ""
                      }`}
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        wishlist.includes(product.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                    >
                      <Heart
                        size={19}
                        fill={
                          wishlist.includes(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    <div className="dash-rating">
                      <Star size={12} fill="currentColor" />
                      {product.rating}
                    </div>

                    <div className="dash-image-overlay">
                      <span>VÉLORA EDIT</span>
                    </div>
                  </div>

                  <div className="dash-product-details">
                    <span className="dash-product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <p className="dash-product-color">
                      {product.color}
                    </p>

                    <div className="dash-price">
                      <strong>
                        ₹{product.price.toLocaleString("en-IN")}
                      </strong>

                      <del>
                        ₹{product.originalPrice.toLocaleString("en-IN")}
                      </del>

                      {discount > 0 && (
                        <span>{discount}% OFF</span>
                      )}
                    </div>

                    <select
                      className="dash-size-select"
                      value={
                        selectedSizes[product.id] || product.sizes[0]
                      }
                      onChange={(e) =>
                        setSelectedSizes((current) => ({
                          ...current,
                          [product.id]: e.target.value,
                        }))
                      }
                      aria-label={`Select size for ${product.name}`}
                    >
                      {product.sizes.map((size) => (
                        <option key={size} value={size}>
                          {size === "One Size" ? "One Size" : `Size ${size}`}
                        </option>
                      ))}
                    </select>

                    <button
                      className={`dash-add-btn ${
                        addedProduct === product.id ? "added" : ""
                      }`}
                      onClick={() => handleAdd(product)}
                    >
                      {addedProduct === product.id ? (
                        <>
                          ADDED TO BAG <Check size={16} />
                        </>
                      ) : (
                        <>
                          ADD TO BAG <ShoppingBag size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="dash-empty">
            <Search size={34} />

            <h3>No products found</h3>

            <p>
              We couldn't find anything matching your search.
              Try changing your filters.
            </p>

            <button onClick={clearFilters}>
              CLEAR FILTERS
            </button>
          </div>
        )}
      </section>

      {/* Editorial banner */}
      <section className="dash-bottom-banner">
        <div className="dash-banner-content">
          <span>THE VÉLORA EDIT</span>

          <h2>
            Dress like <em>you mean it.</em>
          </h2>

          <p>Beautiful things. Beautifully chosen.</p>

          <button
            onClick={() =>
              document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            FIND YOUR STYLE <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="dash-footer">
        <div className="dash-footer-top">
          <Link to="/" className="dash-logo">
            VÉLORA<span>.</span>
          </Link>

          <p>STYLE IS A WAY TO SAY WHO YOU ARE.</p>

          <Link to="/orders">MY ORDERS <ArrowRight size={15} /></Link>
        </div>

        <div className="dash-footer-bottom">
          <span>MADE WITH ♥ BY BHUMIKA</span>
          <span>© 2026 VÉLORA. ALL RIGHTS RESERVED.</span>
        </div>
      </footer>
    </main>
  );
}
