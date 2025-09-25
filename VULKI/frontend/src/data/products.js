export const products = [
  // Men's Collection
  { id: 1, title: "Vulki Alpha Tank", price: 32, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#111", "#333", "#666"], sizes: ["S","M","L","XL","XXL"], sku: "TNK-ALP-001", category: "men" },
  { id: 2, title: "Vulki Power Joggers", price: 65, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#1a1a1a", "#333"], sizes: ["S","M","L","XL","XXL"], sku: "JOG-PWR-002", category: "men" },
  { id: 3, title: "Vulki Beast Hoodie", price: 89, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#111", "#333", "#666"], sizes: ["S","M","L","XL","XXL"], sku: "HD-BST-003", category: "men" },
  { id: 4, title: "Vulki Warrior Shorts", price: 45, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#1a1a1a", "#333"], sizes: ["S","M","L","XL","XXL"], sku: "SRT-WAR-004", category: "men" },
  { id: 5, title: "Vulki Alpha Tee", price: 28, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#111", "#333", "#666"], sizes: ["S","M","L","XL","XXL"], sku: "TEE-ALP-005", category: "men" },
  
  // Women's Collection
  { id: 6, title: "Vulki Luna Sports Bra", price: 42, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#111", "#333", "#666", "#8B5CF6"], sizes: ["XS","S","M","L","XL"], sku: "BRA-LUN-006", category: "women" },
  { id: 7, title: "Vulki Power Leggings", price: 58, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#1a1a1a", "#333", "#8B5CF6"], sizes: ["XS","S","M","L","XL"], sku: "LEG-PWR-007", category: "women" },
  { id: 8, title: "Vulki Luna Crop Top", price: 35, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#111", "#333", "#666", "#8B5CF6"], sizes: ["XS","S","M","L","XL"], sku: "CRP-LUN-008", category: "women" },
  { id: 9, title: "Vulki Warrior Shorts", price: 38, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#1a1a1a", "#333", "#8B5CF6"], sizes: ["XS","S","M","L","XL"], sku: "SRT-WAR-009", category: "women" },
  { id: 10, title: "Vulki Power Hoodie", price: 75, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#111", "#333", "#666", "#8B5CF6"], sizes: ["XS","S","M","L","XL"], sku: "HD-PWR-010", category: "women" },
  
  // Accessories
  { id: 11, title: "Vulki Wolf Gym Bag", price: 55, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"], sizes: ["One Size"], sku: "BAG-WLF-011", category: "accessories" },
  { id: 12, title: "Vulki Power Gloves", price: 25, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"], sizes: ["S","M","L","XL"], sku: "GLV-PWR-012", category: "accessories" },
  { id: 13, title: "Vulki Alpha Headband", price: 15, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666", "#8B5CF6"], sizes: ["One Size"], sku: "HDB-ALP-013", category: "accessories" },
  { id: 14, title: "Vulki Wolf Water Bottle", price: 22, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"], sizes: ["One Size"], sku: "BTL-WLF-014", category: "accessories" },
  { id: 15, title: "Vulki Power Towel", price: 18, image: "https://images.unsplash.com/photo-1506629905607-3a4a0a0a0a0a?w=1200&h=800&fit=crop", colors: ["#000", "#333", "#666"], sizes: ["One Size"], sku: "TWL-PWR-015", category: "accessories" }
];

export function getProductById(id){
  return products.find(p => String(p.id) === String(id));
}

