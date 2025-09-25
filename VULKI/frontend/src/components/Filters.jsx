import { useState } from "react";

export default function Filters({ filters, onFiltersChange, products }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const sizes = [...new Set(products.flatMap(p => p.sizes))].sort();
  const colors = [...new Set(products.flatMap(p => p.colors))].sort();
  
  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters };
    if (newFilters[key]?.includes(value)) {
      newFilters[key] = newFilters[key].filter(v => v !== value);
    } else {
      newFilters[key] = [...(newFilters[key] || []), value];
    }
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    onFiltersChange({});
  };

  return (
    <div className="filters">
      <div className="filters-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Filtri</h3>
        <button className="btn outline" onClick={clearFilters} style={{ fontSize: 14, padding: "6px 12px" }}>
          Cancella tutto
        </button>
      </div>
      
      <div className="filter-group">
        <h4 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600 }}>Taglia</h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {sizes.map(size => (
            <button
              key={size}
              className="btn outline"
              onClick={() => handleFilterChange("sizes", size)}
              style={{
                padding: "4px 8px",
                fontSize: 12,
                borderColor: filters.sizes?.includes(size) ? "#111" : "#E5E7EB",
                background: filters.sizes?.includes(size) ? "#111" : "#fff",
                color: filters.sizes?.includes(size) ? "#fff" : "#111"
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      
      <div className="filter-group" style={{ marginTop: 16 }}>
        <h4 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600 }}>Colore</h4>
        <div className="swatches" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {colors.map(color => (
            <button
              key={color}
              className="swatch"
              onClick={() => handleFilterChange("colors", color)}
              style={{
                width: 24,
                height: 24,
                background: color,
                border: filters.colors?.includes(color) ? "2px solid #111" : "1px solid #ddd",
                borderRadius: "50%",
                cursor: "pointer"
              }}
            />
          ))}
        </div>
      </div>
      
      <div className="filter-group" style={{ marginTop: 16 }}>
        <h4 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600 }}>Prezzo</h4>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="number"
            placeholder="Min"
            value={filters.priceMin || ""}
            onChange={(e) => onFiltersChange({ ...filters, priceMin: e.target.value ? Number(e.target.value) : null })}
            style={{ width: 60, padding: "4px 6px", border: "1px solid #E5E7EB", borderRadius: 4 }}
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.priceMax || ""}
            onChange={(e) => onFiltersChange({ ...filters, priceMax: e.target.value ? Number(e.target.value) : null })}
            style={{ width: 60, padding: "4px 6px", border: "1px solid #E5E7EB", borderRadius: 4 }}
          />
        </div>
      </div>
    </div>
  );
}
