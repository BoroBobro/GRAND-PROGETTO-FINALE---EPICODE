import ProductCard from "./ProductCard.jsx";

export default function BestSeller(){
  const items=[
    {id:1,title:"Vulki Alpha Tank",price:32,image:"https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop",colors:["#111","#333","#666"]},
    {id:6,title:"Vulki Luna Sports Bra",price:42,image:"https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop",colors:["#111","#333","#666","#8B5CF6"]},
    {id:11,title:"Vulki Wolf Gym Bag",price:55,image:"https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop",colors:["#000","#333","#666"]}
  ];
  return (
    <section className="container section">
      <h2 style={{fontFamily:"Montserrat,Inter,sans-serif",fontWeight:800,letterSpacing:"-0.02em",fontSize:28,margin:"0 0 16px"}}>Best seller</h2>
      <div style={{display:"grid",gridAutoFlow:"column",gridAutoColumns:"calc(25% - 18px)",gap:24,overflowX:"auto",paddingBottom:8}}>
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}


