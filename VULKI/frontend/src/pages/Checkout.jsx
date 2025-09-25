import { useState } from "react";
import { useCart } from "../store/CartContext.jsx";

export default function Checkout(){
  const cart = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Italia",
    phone: "",
    paymentMethod: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    nameOnCard: ""
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      // Process order
      alert("Ordine completato! Riceverai una email di conferma.");
      cart.clear();
      window.location.href = "/#/";
    }
  };

  if (cart.items.length === 0) {
    return (
      <section className="container section">
        <h1>Carrello vuoto</h1>
        <p>Non ci sono articoli nel carrello.</p>
        <a href="/#/catalog" className="btn">Continua lo shopping</a>
      </section>
    );
  }

  return (
    <section className="container section">
      <h1 style={{fontFamily:"Montserrat,Inter,sans-serif",fontWeight:800,letterSpacing:"-0.02em",fontSize:32,marginTop:0}}>
        Checkout
      </h1>
      
      <div style={{display:"flex",gap:24}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",gap:16,marginBottom:24}}>
            <div style={{
              width:32,
              height:32,
              borderRadius:"50%",
              background: step >= 1 ? "#111" : "#E5E7EB",
              color: step >= 1 ? "#fff" : "#666",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              fontWeight:600
            }}>
              1
            </div>
            <div>
              <div style={{fontWeight:600}}>Informazioni di spedizione</div>
              <div style={{fontSize:14,color:"#666"}}>Dove inviare il tuo ordine</div>
            </div>
          </div>

          {step === 1 && (
            <form onSubmit={handleSubmit}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                <div>
                  <label style={{display:"block",marginBottom:4,fontWeight:600}}>Nome *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                  />
                </div>
                <div>
                  <label style={{display:"block",marginBottom:4,fontWeight:600}}>Cognome *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                  />
                </div>
              </div>

              <div style={{marginBottom:16}}>
                <label style={{display:"block",marginBottom:4,fontWeight:600}}>Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                />
              </div>

              <div style={{marginBottom:16}}>
                <label style={{display:"block",marginBottom:4,fontWeight:600}}>Indirizzo *</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                />
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:16}}>
                <div>
                  <label style={{display:"block",marginBottom:4,fontWeight:600}}>Città *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                  />
                </div>
                <div>
                  <label style={{display:"block",marginBottom:4,fontWeight:600}}>CAP *</label>
                  <input
                    type="text"
                    required
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                  />
                </div>
                <div>
                  <label style={{display:"block",marginBottom:4,fontWeight:600}}>Paese *</label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleInputChange("country", e.target.value)}
                    style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                  >
                    <option value="Italia">Italia</option>
                    <option value="Francia">Francia</option>
                    <option value="Germania">Germania</option>
                    <option value="Spagna">Spagna</option>
                  </select>
                </div>
              </div>

              <div style={{marginBottom:24}}>
                <label style={{display:"block",marginBottom:4,fontWeight:600}}>Telefono</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                />
              </div>

              <button type="submit" className="btn" style={{width:"100%"}}>
                Continua al pagamento
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit}>
              <div style={{marginBottom:24}}>
                <h3 style={{marginBottom:16}}>Metodo di pagamento</h3>
                <div style={{display:"flex",gap:12,marginBottom:16}}>
                  <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                    />
                    Carta di credito
                  </label>
                  <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === "paypal"}
                      onChange={(e) => handleInputChange("paymentMethod", e.target.value)}
                    />
                    PayPal
                  </label>
                </div>

                {formData.paymentMethod === "card" && (
                  <div>
                    <div style={{marginBottom:16}}>
                      <label style={{display:"block",marginBottom:4,fontWeight:600}}>Numero carta *</label>
                      <input
                        type="text"
                        required
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                        style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                      />
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                      <div>
                        <label style={{display:"block",marginBottom:4,fontWeight:600}}>Scadenza *</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/AA"
                          value={formData.expiryDate}
                          onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                          style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                        />
                      </div>
                      <div>
                        <label style={{display:"block",marginBottom:4,fontWeight:600}}>CVV *</label>
                        <input
                          type="text"
                          required
                          placeholder="123"
                          value={formData.cvv}
                          onChange={(e) => handleInputChange("cvv", e.target.value)}
                          style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                        />
                      </div>
                    </div>
                    <div style={{marginBottom:24}}>
                      <label style={{display:"block",marginBottom:4,fontWeight:600}}>Nome sulla carta *</label>
                      <input
                        type="text"
                        required
                        value={formData.nameOnCard}
                        onChange={(e) => handleInputChange("nameOnCard", e.target.value)}
                        style={{width:"100%",padding:12,border:"1px solid #E5E7EB",borderRadius:6}}
                      />
                    </div>
                  </div>
                )}

                {formData.paymentMethod === "paypal" && (
                  <div style={{padding:24,background:"#f8f9fa",borderRadius:6,textAlign:"center"}}>
                    <p>Sarai reindirizzato a PayPal per completare il pagamento</p>
                  </div>
                )}
              </div>

              <button type="submit" className="btn" style={{width:"100%"}}>
                Completa ordine
              </button>
            </form>
          )}
        </div>

        <div style={{width:300}}>
          <div className="card" style={{padding:16,position:"sticky",top:20}}>
            <h3 style={{margin:"0 0 16px"}}>Riepilogo ordine</h3>
            <div style={{marginBottom:16}}>
              {cart.items.map(item => (
                <div key={item.key} style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <div style={{fontSize:14}}>
                    {item.title} ({item.size})
                  </div>
                  <div style={{fontSize:14,fontWeight:600}}>
                    € {(item.price * item.qty).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div style={{borderTop:"1px solid #E5E7EB",paddingTop:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span>Subtotale</span>
                <span>€ {cart.total.toFixed(2)}</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span>Spedizione</span>
                <span>€ {cart.total >= 50 ? "0.00" : "5.99"}</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontWeight:600,fontSize:18}}>
                <span>Totale</span>
                <span>€ {(cart.total + (cart.total >= 50 ? 0 : 5.99)).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
