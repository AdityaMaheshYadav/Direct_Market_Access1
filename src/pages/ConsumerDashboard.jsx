import React, { useState, useEffect } from "react";
import { fetchProducts } from "../api/api";
import { translations } from "../translations";

export default function ConsumerDashboard({
  language,
  goHome,
  addToCart,
  cart,
  removeFromCart,
  clearCart,
  goToPayment,
  darkMode,
}) {
  const t = translations[language] || translations["en"];

  const [activeTab, setActiveTab] = useState("shop");
  const [products, setProducts] = useState([]);

  /* ------------------------------------------------------------
      FETCH PRODUCTS
  ------------------------------------------------------------ */
  useEffect(() => {
    loadProducts();
  }, [language]);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts(language);
      setProducts(data || []);
    } catch (e) {
      console.error("Error loading products", e);
    }
  };

  /* REAL PRODUCT IMAGES */
  const productImages = {
    wheat: "https://images.unsplash.com/photo-1598514982627-4c19b201e179",
    rice: "https://images.unsplash.com/photo-1603899122478-9b87c0f205b3",
    potato: "https://images.unsplash.com/photo-1598514982627-4c19b201e179",
    tomato: "https://images.unsplash.com/photo-1598514982627-4c19b201e179",
    onion: "https://images.unsplash.com/photo-1601004890707-44aa0986e8c0",
    milk: "https://images.unsplash.com/photo-1580910051074-7afc5a50b8d3",
    sugarcane: "https://images.unsplash.com/photo-1600611146765-8156045dcca5",
    corn: "https://images.unsplash.com/photo-1506801310323-534be5e7f325",
    cotton: "https://images.unsplash.com/photo-1607083200813-5816240e0eaa",
    vegetables: "https://images.unsplash.com/photo-1598514982627-4c19b201e179",
    fruits: "https://images.unsplash.com/photo-1542834849-5303b953d6a4",
    spices: "https://images.unsplash.com/photo-1615486640180-bd5cb07f461e",
  };

  const resolveProductImage = (name) => {
    if (!name) return "https://via.placeholder.com/300x170?text=Product";
    const key = name.toLowerCase();
    for (const item in productImages) {
      if (key.includes(item)) return productImages[item];
    }
    return "https://via.placeholder.com/300x170?text=Product";
  };

  /* CART LOGIC */
  const handleRemoveFromCart = (id) => removeFromCart(id);

  const totalPrice = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.cartQty || 1),
    0
  );

  return (
    <div className={`dashboard-container ${darkMode ? "dark" : ""}`}>
      <div className="dashboard-layout">

        {/* SIDEBAR */}
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <div className="avatar-circle">🛒</div>
            <h2 className="sidebar-name">{t.consumerDashboard || "Consumer Dashboard"}</h2>
            <p className="sidebar-sub">{t.availableProducts || "Available Products"}</p>
          </div>

          <nav className="sidebar-nav">
            {/* SHOP */}
            <button
              className={`nav-link ${activeTab === "shop" ? "active" : ""}`}
              onClick={() => setActiveTab("shop")}
            >
              🛍️ {t.shop}
            </button>

            {/* CART — FIXED TEXT + ICON */}
            <button
              className={`nav-link ${activeTab === "cart" ? "active" : ""}`}
              onClick={() => setActiveTab("cart")}
            >
              🛒 {t.cart} ({cart.length})
            </button>

            {/* ORDERS */}
            <button
              className={`nav-link ${activeTab === "orders" ? "active" : ""}`}
              onClick={() => setActiveTab("orders")}
            >
              📦 {t.orders}
            </button>

            {/* PROFILE */}
            <button
              className={`nav-link ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              👤 {t.profile}
            </button>
          </nav>
        </aside>

        {/* MAIN PANEL */}
        <main className="dashboard-main">
          <div className="dashboard-header">
            <h1>{t.consumerDashboard}</h1>
          </div>

          {/* SHOP TAB */}
          {activeTab === "shop" && (
            <div className="tab-panel">
              <h2>{t.availableProducts}</h2>

              <div className="product-grid">
                {products.map((p) => (
                  <div className="shop-card" key={p.id}>
                    <img className="shop-img" src={resolveProductImage(p.name)} alt={p.name} />
                    <h3>{p.name}</h3>
                    <p className="shop-desc">{p.description}</p>
                    <p className="shop-price">₹{p.price}</p>

                    <button
                      className="primary-btn cart-animate-btn"
                      onClick={(e) => {
                        addToCart(p);
                        e.target.classList.add("btn-clicked");
                        setTimeout(() => e.target.classList.remove("btn-clicked"), 300);
                      }}
                    >
                      {t.addToCart}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CART TAB */}
          {activeTab === "cart" && (
            <div className="cart-section">
              <h2 className="section-title">🛒 {t.yourCart || "Your Cart"}</h2>

              {cart.length === 0 ? (
                <p className="empty-cart-text">{t.emptyCart}</p>
              ) : (
                <>
                  <div className="cart-items-container">
                    {cart.map((item) => (
                      <div className="cart-item-card-premium" key={item.id}>
                        <img
                          src={resolveProductImage(item.name)}
                          alt="product"
                          className="cart-item-img"
                        />

                        <div className="cart-item-info">
                          <h3>{item.name}</h3>
                          <p className="cart-desc">{item.description}</p>

                          <div className="cart-meta">
                            <span className="cart-price">₹{item.price}</span>
                            <span className="cart-qty">{t.quantity || "Qty"}: {item.cartQty}</span>
                          </div>
                        </div>

                        <button
                          className="cart-remove-btn"
                          onClick={() => handleRemoveFromCart(item.id)}
                        >
                          {t.remove}
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary-premium">
                    <h3>{t.orderSummary || "Order Summary"}</h3>

                    <div className="summary-row">
                      <span>{t.totalItems || "Total Items"}</span>
                      <span>{cart.length}</span>
                    </div>

                    <div className="summary-row">
                      <span>{t.totalAmount}</span>
                      <span>₹{totalPrice}</span>
                    </div>

                    <button className="checkout-btn" onClick={goToPayment}>
                      {t.proceedToPayment}
                    </button>

                    <button className="clear-cart-btn" onClick={clearCart}>
                      {t.clearCart}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && <p>{t.orders} — No orders yet</p>}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="profile-box">
              <p><strong>{t.name || "Name"}:</strong> Guest</p>
              <p><strong>Email:</strong> —</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

