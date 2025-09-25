import Hero from "../components/Hero.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import CategoryStrip from "../components/CategoryStrip.jsx";
import USP from "../components/USP.jsx";
import PromoBanner from "../components/PromoBanner.jsx";
import BestSeller from "../components/BestSeller.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <PromoBanner />
      
      {/* New Arrivals Section */}
      <section style={{ padding: "80px 0", background: "#f8f9fa" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ 
              fontFamily: "Montserrat,Inter,sans-serif", 
              fontWeight: 800, 
              fontSize: "48px", 
              letterSpacing: "-0.02em", 
              margin: "0 0 16px",
              background: "linear-gradient(135deg, #1F2937 0%, #4B5563 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              NUOVE ARRIVI
            </h2>
            <p style={{ fontSize: "18px", color: "#6B7280", margin: "0 0 32px" }}>
              Scopri la collezione più recente di Vulki
            </p>
            <a href="/#/catalog?category=men" className="btn" style={{ marginRight: "16px" }}>
              UOMO
            </a>
            <a href="/#/catalog?category=women" className="btn outline">
              DONNA
            </a>
          </div>
        </div>
      </section>

      <BestSeller />
      
      {/* Motivation Section */}
      <section style={{ 
        padding: "100px 0", 
        background: "linear-gradient(135deg, #1F2937 0%, #374151 100%)",
        color: "white",
        textAlign: "center"
      }}>
        <div className="container">
          <h2 style={{ 
            fontFamily: "Montserrat,Inter,sans-serif", 
            fontWeight: 800, 
            fontSize: "56px", 
            letterSpacing: "-0.02em", 
            margin: "0 0 24px",
            lineHeight: "1.1"
          }}>
            UNLEASH YOUR POTENTIAL
          </h2>
          <p style={{ 
            fontSize: "24px", 
            margin: "0 0 40px", 
            opacity: 0.9,
            maxWidth: "600px",
            margin: "0 auto 40px"
          }}>
            Non è solo abbigliamento. È un modo di vivere. È la mentalità di chi non si ferma mai.
          </p>
          <a href="/#/catalog" className="btn" style={{ 
            background: "white", 
            color: "#1F2937",
            fontSize: "18px",
            padding: "16px 32px"
          }}>
            SCOPRI LA COLLEZIONE
          </a>
        </div>
      </section>

      <CategoryStrip />
      
      {/* Accessories Section */}
      <section style={{ padding: "80px 0", background: "#fff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ 
              fontFamily: "Montserrat,Inter,sans-serif", 
              fontWeight: 800, 
              fontSize: "42px", 
              letterSpacing: "-0.02em", 
              margin: "0 0 16px"
            }}>
              ACCESSORI ESSENZIALI
            </h2>
            <p style={{ fontSize: "18px", color: "#6B7280", margin: "0 0 32px" }}>
              Completa il tuo look con i nostri accessori premium
            </p>
          </div>
          <div className="grid cols-4">
            {[
              { id: 11, title: "Vulki Wolf Gym Bag", price: 55, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"] },
              { id: 12, title: "Vulki Power Gloves", price: 25, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"] },
              { id: 13, title: "Vulki Alpha Headband", price: 15, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666", "#8B5CF6"] },
              { id: 14, title: "Vulki Wolf Water Bottle", price: 22, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"] }
            ].map((product) => (
              <div key={product.id} className="card" style={{ transition: "transform 0.3s ease" }}>
                <img src={product.image} alt={product.title} style={{ width: "100%", height: "300px", objectFit: "cover" }} />
                <div className="card-body">
                  <h3 style={{ margin: "0 0 8px", fontSize: "18px", fontWeight: "600" }}>{product.title}</h3>
                  <div className="price" style={{ fontSize: "20px", fontWeight: "700" }}>€{product.price}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a href="/#/catalog?category=accessories" className="btn outline">
              VEDI TUTTI GLI ACCESSORI
            </a>
          </div>
        </div>
      </section>

      <USP />
      
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} VULKI. Tutti i diritti riservati.
        </div>
      </footer>
    </>
  );
}
