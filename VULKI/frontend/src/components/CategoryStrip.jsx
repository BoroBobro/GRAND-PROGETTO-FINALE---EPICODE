export default function CategoryStrip(){
  const items = [
    { 
      href: "/#/catalog?category=men", 
      title: "UOMO", 
      subtitle: "Power & Performance",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop",
      color: "#1F2937"
    },
    { 
      href: "/#/catalog?category=women", 
      title: "DONNA", 
      subtitle: "Strength & Style",
      img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop",
      color: "#8B5CF6"
    },
    { 
      href: "/#/catalog?category=accessories", 
      title: "ACCESSORI", 
      subtitle: "Complete Your Look",
      img: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop",
      color: "#059669"
    }
  ];
  return (
    <section style={{ padding: "80px 0", background: "#f8f9fa" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{ 
            fontFamily: "Montserrat,Inter,sans-serif", 
            fontWeight: 800, 
            fontSize: "42px", 
            letterSpacing: "-0.02em", 
            margin: "0 0 16px"
          }}>
            SCEGLI LA TUA CATEGORIA
          </h2>
          <p style={{ fontSize: "18px", color: "#6B7280", margin: "0" }}>
            Trova il tuo stile perfetto
          </p>
        </div>
        <div className="grid cols-4" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "32px" }}>
          {items.map((i) => (
            <a 
              key={i.title} 
              href={i.href}
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                background: "white",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                textDecoration: "none",
                color: "inherit"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
              }}
            >
              <div style={{ position: "relative", height: "300px", overflow: "hidden" }}>
                <img 
                  src={i.img} 
                  alt={i.title} 
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    transition: "transform 0.3s ease"
                  }}
                />
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: `linear-gradient(135deg, ${i.color}80 0%, ${i.color}40 100%)`
                }}></div>
                <div style={{
                  position: "absolute",
                  top: "20px",
                  left: "20px",
                  background: "rgba(0,0,0,0.8)",
                  color: "white",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em"
                }}>
                  {i.subtitle}
                </div>
              </div>
              <div style={{ 
                padding: "24px",
                textAlign: "center"
              }}>
                <h3 style={{ 
                  margin: "0 0 8px", 
                  fontSize: "24px", 
                  fontWeight: "800",
                  color: i.color,
                  letterSpacing: "0.05em"
                }}>
                  {i.title}
                </h3>
                <div style={{ 
                  fontSize: "16px", 
                  color: "#6B7280",
                  marginBottom: "16px"
                }}>
                  {i.subtitle}
                </div>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: i.color,
                  fontWeight: "600",
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em"
                }}>
                  SCOPRI <span>→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
