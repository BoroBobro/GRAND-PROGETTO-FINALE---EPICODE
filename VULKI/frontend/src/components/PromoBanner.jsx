export default function PromoBanner(){
  return (
    <section style={{ padding: "0", background: "linear-gradient(90deg, #1F2937 0%, #374151 100%)" }}>
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 24,
          background: "linear-gradient(90deg, #1F2937 0%, #374151 100%)",
          color: "#fff",
          padding: "16px 24px",
          textAlign: "center"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ 
            fontSize: "16px", 
            fontWeight: "700", 
            letterSpacing: "0.1em",
            textTransform: "uppercase"
          }}>
            🚀 NUOVA COLLEZIONE
          </span>
          <span style={{ opacity: 0.7 }}>|</span>
          <span style={{ fontSize: "16px", opacity: 0.9 }}>
            Sconto del 20% su tutto
          </span>
        </div>
        <a
          href="/#/catalog"
          style={{ 
            color: "#fff", 
            textDecoration: "underline",
            fontWeight: "600",
            fontSize: "16px"
          }}
        >
          Scopri ora →
        </a>
      </div>
    </section>
  );
}
