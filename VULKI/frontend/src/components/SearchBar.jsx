import { useState } from "react";

export default function SearchBar({ onSearch, placeholder = "Cerca prodotti..." }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} style={{ position: "relative", maxWidth: 400 }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "12px 16px 12px 40px",
          border: "1px solid #E5E7EB",
          borderRadius: 6,
          fontSize: 14
        }}
      />
      <button
        type="submit"
        style={{
          position: "absolute",
          left: 12,
          top: "50%",
          transform: "translateY(-50%)",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: 16
        }}
      >
        🔍
      </button>
    </form>
  );
}
