import { useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { useState } from "react";
import { useCart } from "../store/CartContext.jsx";
import SizeGuide from "../components/SizeGuide.jsx";

export default function Product(){
  const { id } = useParams();
  const product = getProductById(id);
  const cart = useCart();
  const [size, setSize] = useState(product?.sizes?.[0] ?? "");
  const [color, setColor] = useState(product?.colors?.[0] ?? "");
  const [qty, setQty] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  if(!product){
    return <section className="container section">Prodotto non trovato.</section>;
  }

  const handleAddToCart = () => {
    cart.add({ 
      id: product.id, 
      title: product.title, 
      price: product.price, 
      image: product.image, 
      size, 
      color 
    }, qty);
    
    // Show success feedback
    alert(`${product.title} aggiunto al carrello!`);
  };

  return (
    <section className="container section">
      <div className="grid" style={{gridTemplateColumns: "1.1fr .9fr", gap: 32}}>
        <div>
          <img src={product.image} alt={product.title} style={{width:"100%",borderRadius:8}} />
        </div>
        <div>
          <h1 style={{fontFamily:"Montserrat,Inter,sans-serif",fontWeight:800,letterSpacing:"-0.02em",fontSize:32,marginTop:0}}>{product.title}</h1>
          <div className="price" style={{fontSize:24,marginBottom:16}}>€ {product.price}</div>
          <div style={{marginBottom:12,fontSize:14,color:"#666"}}>SKU: {product.sku}</div>
          
          <div style={{marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <div style={{fontWeight:600}}>Taglia</div>
              <button 
                className="btn outline" 
                onClick={() => setShowSizeGuide(true)}
                style={{fontSize:12,padding:"4px 8px"}}
              >
                Guida taglie
              </button>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {product.sizes.map(s => (
                <button 
                  key={s} 
                  className="btn outline" 
                  onClick={() => setSize(s)} 
                  style={{
                    borderColor: size===s? "#111":"#E5E7EB",
                    background: size===s? "#111":"#fff",
                    color: size===s? "#fff":"#111"
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          
          <div style={{marginBottom:16}}>
            <div style={{fontWeight:600,marginBottom:6}}>Colore</div>
            <div className="swatches" style={{display:"flex",gap:8}}>
              {product.colors.map(c => (
                <button
                  key={c} 
                  className="swatch" 
                  onClick={() => setColor(c)} 
                  style={{
                    width:32,
                    height:32,
                    background:c, 
                    border: color===c? "2px solid #111":"1px solid #ddd",
                    borderRadius:"50%",
                    cursor:"pointer"
                  }} 
                />
              ))}
            </div>
          </div>
          
          <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:24}}>
            <input 
              type="number" 
              min={1} 
              value={qty} 
              onChange={e=>setQty(Math.max(1, Number(e.target.value)||1))} 
              style={{width:72,padding:10,border:"1px solid #E5E7EB",borderRadius:6}} 
            />
            <button className="btn" onClick={handleAddToCart} style={{flex:1}}>
              Aggiungi al carrello
            </button>
          </div>

          {/* Product details tabs */}
          <div style={{borderTop:"1px solid #E5E7EB",paddingTop:16}}>
            <div style={{display:"flex",gap:16,marginBottom:16}}>
              <button 
                className={activeTab === "description" ? "btn outline" : "btn"}
                onClick={() => setActiveTab("description")}
                style={{fontSize:14,padding:"6px 12px"}}
              >
                Descrizione
              </button>
              <button 
                className={activeTab === "details" ? "btn outline" : "btn"}
                onClick={() => setActiveTab("details")}
                style={{fontSize:14,padding:"6px 12px"}}
              >
                Dettagli
              </button>
              <button 
                className={activeTab === "shipping" ? "btn outline" : "btn"}
                onClick={() => setActiveTab("shipping")}
                style={{fontSize:14,padding:"6px 12px"}}
              >
                Spedizione
              </button>
            </div>
            
            <div style={{fontSize:14,lineHeight:1.6}}>
              {activeTab === "description" && (
                <div>
                  <p>Prodotto di alta qualità progettato per le tue sessioni di allenamento. Materiali tecnici che garantiscono comfort e performance.</p>
                </div>
              )}
              {activeTab === "details" && (
                <div>
                  <p><strong>Materiale:</strong> 95% Poliestere, 5% Elastan</p>
                  <p><strong>Cura:</strong> Lavaggio a 30°C, non candeggiare</p>
                  <p><strong>Paese di origine:</strong> Italia</p>
                </div>
              )}
              {activeTab === "shipping" && (
                <div>
                  <p><strong>Spedizione:</strong> 24-48h in tutta Italia</p>
                  <p><strong>Reso:</strong> 30 giorni per il reso gratuito</p>
                  <p><strong>Spedizione gratuita:</strong> per ordini sopra €50</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <SizeGuide isOpen={showSizeGuide} onClose={() => setShowSizeGuide(false)} />
    </section>
  );
}


