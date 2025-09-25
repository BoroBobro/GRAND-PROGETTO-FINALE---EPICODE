import { useCart } from "../store/CartContext.jsx";

export default function CartDrawer({ isOpen, onClose }) {
  const cart = useCart();

  if (!isOpen) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      right: 0,
      bottom: 0,
      width: 400,
      background: "#fff",
      boxShadow: "-4px 0 12px rgba(0,0,0,0.1)",
      zIndex: 1000,
      display: "flex",
      flexDirection: "column"
    }}>
      <div style={{
        padding: 16,
        borderBottom: "1px solid #E5E7EB",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Carrello ({cart.items.length})</h3>
        <button 
          onClick={onClose}
          style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer" }}
        >
          ×
        </button>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
        {cart.items.length === 0 ? (
          <div style={{ textAlign: "center", color: "#666", marginTop: 32 }}>
            Il carrello è vuoto
          </div>
        ) : (
          <div>
            {cart.items.map(item => (
              <div key={item.key} style={{
                display: "flex",
                gap: 12,
                padding: "12px 0",
                borderBottom: "1px solid #f0f0f0"
              }}>
                <img 
                  src={item.image} 
                  alt={item.title}
                  style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 4 }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
                    Taglia {item.size} • <span style={{
                      display: "inline-block",
                      width: 12,
                      height: 12,
                      background: item.color,
                      borderRadius: "50%",
                      verticalAlign: "middle",
                      marginRight: 4
                    }}></span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>
                      € {(item.price * item.qty).toFixed(2)}
                    </div>
                    <button 
                      className="btn outline"
                      onClick={() => cart.remove(item.key)}
                      style={{ fontSize: 12, padding: "2px 6px" }}
                    >
                      Rimuovi
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.items.length > 0 && (
        <div style={{
          padding: 16,
          borderTop: "1px solid #E5E7EB",
          background: "#f8f9fa"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
            <span style={{ fontWeight: 600 }}>Totale</span>
            <span style={{ fontWeight: 600, fontSize: 18 }}>€ {cart.total.toFixed(2)}</span>
          </div>
          <a 
            href="/#/cart" 
            className="btn" 
            style={{ width: "100%", textAlign: "center" }}
            onClick={onClose}
          >
            Vai al carrello
          </a>
        </div>
      )}
    </div>
  );
}
