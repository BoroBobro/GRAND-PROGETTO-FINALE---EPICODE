import { useState, useMemo, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard.jsx";
import Filters from "../components/Filters.jsx";
import SearchBar from "../components/SearchBar.jsx";

export default function Catalog(){
  const location = useLocation();
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Handle URL parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    if (category && ['men', 'women', 'accessories'].includes(category)) {
      setSelectedCategory(category);
    }
  }, [location.search]);

  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Size filter
    if (filters.sizes?.length) {
      filtered = filtered.filter(p => 
        p.sizes.some(size => filters.sizes.includes(size))
      );
    }

    // Color filter
    if (filters.colors?.length) {
      filtered = filtered.filter(p => 
        p.colors.some(color => filters.colors.includes(color))
      );
    }

    // Price filter
    if (filters.priceMin !== null) {
      filtered = filtered.filter(p => p.price >= filters.priceMin);
    }
    if (filters.priceMax !== null) {
      filtered = filtered.filter(p => p.price <= filters.priceMax);
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return filtered;
  }, [filters, searchQuery, sortBy, selectedCategory]);

  return (
    <section className="container section">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:16}}>
        <h1 style={{fontFamily:"Montserrat,Inter,sans-serif",fontWeight:800,letterSpacing:"-0.02em",fontSize:32,margin:0}}>Catalogo</h1>
        <div style={{fontSize:14,color:"#666"}}>{filteredProducts.length} prodotti</div>
      </div>
      
      <div style={{display:"flex",gap:24,marginBottom:24}}>
        <SearchBar onSearch={setSearchQuery} />
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{padding:"8px 12px",border:"1px solid #E5E7EB",borderRadius:6}}
        >
          <option value="all">Tutte le categorie</option>
          <option value="men">Uomo</option>
          <option value="women">Donna</option>
          <option value="accessories">Accessori</option>
        </select>
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{padding:"8px 12px",border:"1px solid #E5E7EB",borderRadius:6}}
        >
          <option value="relevance">Rilevanza</option>
          <option value="newest">Più recenti</option>
          <option value="price-asc">Prezzo: basso-alto</option>
          <option value="price-desc">Prezzo: alto-basso</option>
        </select>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"250px 1fr",gap:24}}>
        <Filters 
          filters={filters} 
          onFiltersChange={setFilters} 
          products={products} 
        />
        <div className="grid cols-4">
          {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}


