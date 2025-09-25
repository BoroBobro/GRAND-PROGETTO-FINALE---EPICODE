import { useState } from "react";
import wolf from "../assets/wolf.svg"; 
import { useCart } from "../store/CartContext.jsx";
import CartDrawer from "./CartDrawer.jsx";

export default function Navbar(){
  const cart = useCart();
  const [showCart, setShowCart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  return (
    <>
      <header className="nav" onMouseLeave={() => setShowMenu(false)}>
        <div className="container nav-inner">
          <div className="nav-left" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button 
              aria-label="Open menu"
              onClick={() => setShowMenu(v => !v)}
              style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: 6, padding: 6, cursor: "pointer" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            {showMenu && (
              <div 
                role="menu"
                style={{ position: "absolute", top: 64, left: 24, background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, boxShadow: "0 8px 24px rgba(0,0,0,0.08)", padding: 8, minWidth: 180 }}
              >
                <a href="/#/catalog" role="menuitem" style={{ display: "block", padding: "10px 12px", borderRadius: 6 }}>Catalogo</a>
                <a href="/#/catalog?category=men" role="menuitem" style={{ display: "block", padding: "10px 12px", borderRadius: 6 }}>Uomo</a>
                <a href="/#/catalog?category=women" role="menuitem" style={{ display: "block", padding: "10px 12px", borderRadius: 6 }}>Donna</a>
                <a href="/#/catalog?category=accessories" role="menuitem" style={{ display: "block", padding: "10px 12px", borderRadius: 6 }}>Accessori</a>
                <a href="/#/about" role="menuitem" style={{ display: "block", padding: "10px 12px", borderRadius: 6 }}>About</a>
              </div>
            )}
          </div>

          <a href="/#/" className="logo logo-center" style={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
            <img src={wolf} alt="Vulki logo" style={{ width: 28, height: 28, marginRight: 8 }} />
            <span style={{ fontWeight: 800, letterSpacing: 1 }}>Vulki</span>
          </a>

          <div className="nav-actions">
            <button 
              type="button"
              onClick={() => setShowSearch(true)}
              aria-label="Search"
              style={{ display: "inline-flex", background: "none", border: "none", cursor: "pointer" }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <a href="/#/account" style={{ marginLeft: 12, display: "inline-flex" }} aria-label="Account">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </a>
            <button 
              onClick={() => setShowCart(true)}
              style={{ 
                background: "none", 
                border: "none", 
                cursor: "pointer", 
                marginLeft: 12,
                position: "relative"
              }}
              aria-label="Cart"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M6 6h15l-1.5 8.5a2 2 0 0 1-2 1.5H9a2 2 0 0 1-2-1.5L5 3H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="10" cy="20" r="1.5" fill="currentColor" />
                <circle cx="17" cy="20" r="1.5" fill="currentColor" />
              </svg>
              {cart.items.length > 0 && (
                <span style={{
                  position: "absolute",
                  top: -8,
                  right: -8,
                  background: "#DC2626",
                  color: "#fff",
                  borderRadius: "50%",
                  width: 18,
                  height: 18,
                  fontSize: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600
                }}>
                  {cart.items.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      {showSearch && (
        <div 
          onClick={() => setShowSearch(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.35)",
            zIndex: 60,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: 80
          }}
          aria-modal="true"
          role="dialog"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(720px, 92%)",
              background: "#fff",
              border: "1px solid #E5E7EB",
              borderRadius: 12,
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              padding: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="#6B7280" strokeWidth="2" />
                <path d="M20 20L16.65 16.65" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input 
                autoFocus
                placeholder="Cerca prodotti..."
                aria-label="Search input"
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  fontSize: 16,
                  padding: "10px 4px"
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setShowSearch(false);
                }}
              />
              <button 
                type="button"
                onClick={() => setShowSearch(false)}
                aria-label="Close search"
                style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
      <CartDrawer isOpen={showCart} onClose={() => setShowCart(false)} />
    </>
  );
}
