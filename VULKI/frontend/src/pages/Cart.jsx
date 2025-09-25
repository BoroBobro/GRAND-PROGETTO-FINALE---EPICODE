import { useCart } from "../store/CartContext.jsx";

export default function Cart(){
  const cart = useCart();
  return (
    <section className="container section">
      <h1 style={{fontFamily:"Montserrat,Inter,sans-serif",fontWeight:800,letterSpacing:"-0.02em",fontSize:32,marginTop:0}}>Carrello</h1>
      {cart.items.length === 0 ? (
        <div>Il carrello è vuoto.</div>
      ) : (
        <div className="grid" style={{gridTemplateColumns:"2fr 1fr",gap:24}}>
          <div>
            {cart.items.map(i => (
              <div key={i.key} className="card" style={{display:"grid",gridTemplateColumns:"96px 1fr auto",gap:16,alignItems:"center",padding:12,marginBottom:12}}>
                <img src={i.image} alt={i.title} style={{width:96,height:96,objectFit:"cover"}} />
                <div>
                  <div style={{fontWeight:600}}>{i.title}</div>
                  <div style={{fontSize:14,color:"#666"}}>Taglia {i.size} • <span style={{display:"inline-block",width:10,height:10,background:i.color,border:"1px solid #ddd",borderRadius:"50%",verticalAlign:"middle"}}></span></div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div className="price">€ {(i.price * i.qty).toFixed(2)}</div>
                  <button className="btn outline" style={{marginTop:6}} onClick={()=>cart.remove(i.key)}>Rimuovi</button>
                </div>
              </div>
            ))}
          </div>
          <aside className="card" style={{padding:16}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><div>Subtotale</div><div>€ {cart.total.toFixed(2)}</div></div>
            <a className="btn" href="/#/checkout" style={{width:"100%",marginTop:8}}>Vai al checkout</a>
          </aside>
        </div>
      )}
    </section>
  );
}


