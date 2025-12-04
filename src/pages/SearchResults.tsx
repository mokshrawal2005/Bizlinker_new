import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "@/hooks/use-toast";

// Import images
import apparel1 from "@/assets/apparel-1.jpg";
import electronics1 from "@/assets/electronics-1.jpg";
import electronics2 from "@/assets/electronics-2.jpg";
import electronics3 from "@/assets/electronics-3.jpg";
import furniture1 from "@/assets/furniture-1.jpg";
import homeGarden1 from "@/assets/home-garden-1.jpg";
import homeGarden2 from "@/assets/home-garden-2.jpg";
import medical1 from "@/assets/medical-1.jpg";
import packaging1 from "@/assets/packaging-1.jpg";
import rawMaterials1 from "@/assets/raw-materials-1.jpg";
import tools1 from "@/assets/tools-1.jpg";
import tools2 from "@/assets/tools-2.jpg";
import vehicleParts1 from "@/assets/vehicle-parts-1.jpg";

// All products data for searching
const allProducts = [
  { id: 1, name: "Business Blazer Collection", category: "Apparel & Accessories", price: "$85", rating: 4.8, supplier: "Fashion Forward Ltd", image: apparel1, minOrder: "50 units" },
  { id: 2, name: "Professional Suits", category: "Apparel & Accessories", price: "$120", rating: 4.7, supplier: "Elite Garments", image: apparel1, minOrder: "30 units" },
  { id: 3, name: "Smartphone Pro Max", category: "Consumer Electronics", price: "$899", rating: 4.9, supplier: "TechHub Electronics", image: electronics1, minOrder: "10 units" },
  { id: 4, name: "Wireless Earbuds Elite", category: "Consumer Electronics", price: "$149", rating: 4.7, supplier: "AudioTech Co", image: electronics2, minOrder: "25 units" },
  { id: 5, name: "4K Smart TV 55\"", category: "Consumer Electronics", price: "$599", rating: 4.8, supplier: "ScreenMaster Ltd", image: electronics3, minOrder: "5 units" },
  { id: 6, name: "Executive Office Desk", category: "Furniture", price: "$450", rating: 4.8, supplier: "Office Comfort Inc", image: furniture1, minOrder: "5 units" },
  { id: 7, name: "Ergonomic Chair Pro", category: "Furniture", price: "$320", rating: 4.9, supplier: "SitWell Corp", image: furniture1, minOrder: "10 units" },
  { id: 8, name: "Garden Tool Set Premium", category: "Home & Garden", price: "$89", rating: 4.6, supplier: "GreenThumb Tools", image: homeGarden1, minOrder: "20 units" },
  { id: 9, name: "Outdoor Furniture Set", category: "Home & Garden", price: "$750", rating: 4.8, supplier: "PatioLife Inc", image: homeGarden2, minOrder: "3 units" },
  { id: 10, name: "Surgical Masks N95", category: "Medical Supplies", price: "$25", rating: 4.9, supplier: "MedSafe Corp", image: medical1, minOrder: "500 units" },
  { id: 11, name: "First Aid Kit Professional", category: "Medical Supplies", price: "$45", rating: 4.7, supplier: "HealthGuard Ltd", image: medical1, minOrder: "50 units" },
  { id: 12, name: "Cardboard Boxes Bulk", category: "Packaging", price: "$0.50", rating: 4.5, supplier: "PackRight Solutions", image: packaging1, minOrder: "1000 units" },
  { id: 13, name: "Eco-Friendly Packaging", category: "Packaging", price: "$0.75", rating: 4.8, supplier: "GreenPack Inc", image: packaging1, minOrder: "500 units" },
  { id: 14, name: "Steel Sheets Industrial", category: "Raw Materials", price: "$150", rating: 4.6, supplier: "MetalWorks Corp", image: rawMaterials1, minOrder: "50 sheets" },
  { id: 15, name: "Aluminum Ingots", category: "Raw Materials", price: "$200", rating: 4.7, supplier: "AlumPure Ltd", image: rawMaterials1, minOrder: "100 kg" },
  { id: 16, name: "Professional Tool Kit", category: "Tools & Hardware", price: "$199", rating: 4.8, supplier: "ToolMaster Pro", image: tools1, minOrder: "10 units" },
  { id: 17, name: "Power Drill Set", category: "Tools & Hardware", price: "$149", rating: 4.7, supplier: "DrillPro Inc", image: tools2, minOrder: "15 units" },
  { id: 18, name: "Brake Pads Premium", category: "Vehicle Parts", price: "$65", rating: 4.8, supplier: "AutoParts Direct", image: vehicleParts1, minOrder: "20 sets" },
  { id: 19, name: "Engine Oil 5W-30", category: "Vehicle Parts", price: "$35", rating: 4.9, supplier: "LubeTech Corp", image: vehicleParts1, minOrder: "50 units" },
];

const categories = [
  "Apparel & Accessories",
  "Consumer Electronics",
  "Furniture",
  "Home & Garden",
  "Medical Supplies",
  "Packaging",
  "Raw Materials",
  "Tools & Hardware",
  "Vehicle Parts"
];

// Category synonyms/alternate names mapping
const categorySynonyms: Record<string, string[]> = {
  "Apparel & Accessories": ["clothing", "clothes", "fashion", "garments", "wear", "dress", "shirts", "pants", "suits", "uniforms", "textiles"],
  "Consumer Electronics": ["electronics", "gadgets", "devices", "tech", "technology", "phones", "laptops", "computers", "tablets", "tv", "television", "audio", "speakers"],
  "Furniture": ["office furniture", "home furniture", "chairs", "desks", "tables", "sofas", "beds", "cabinets", "shelves", "wardrobes"],
  "Home & Garden": ["garden", "home", "outdoor", "plants", "lawn", "patio", "decor", "home decor", "kitchen", "bathroom", "lighting"],
  "Medical Supplies": ["medical", "healthcare", "health", "hospital", "clinic", "pharmaceutical", "medicines", "surgical", "first aid", "safety equipment"],
  "Packaging": ["boxes", "cartons", "wrapping", "containers", "shipping", "packing materials", "bubble wrap", "tape", "labels"],
  "Raw Materials": ["materials", "steel", "aluminum", "metal", "plastic", "rubber", "wood", "lumber", "chemicals", "textiles", "fabric"],
  "Tools & Hardware": ["tools", "hardware", "equipment", "drills", "saws", "hammers", "screwdrivers", "wrenches", "power tools", "hand tools", "fasteners", "screws", "nails"],
  "Vehicle Parts": ["car parts", "bike parts", "truck parts", "auto parts", "automobile", "automotive", "motor", "engine", "tires", "wheels", "brakes", "batteries", "spare parts", "motorcycle parts"]
};

// Function to check if query matches category or its synonyms
const matchesCategoryOrSynonyms = (category: string, query: string): boolean => {
  const categoryLower = category.toLowerCase();
  if (categoryLower.includes(query)) return true;
  
  const synonyms = categorySynonyms[category] || [];
  return synonyms.some(synonym => synonym.toLowerCase().includes(query) || query.includes(synonym.toLowerCase()));
};

// Function to get matching category from query (for products)
const getCategoryFromQuery = (query: string): string | null => {
  for (const [category, synonyms] of Object.entries(categorySynonyms)) {
    if (category.toLowerCase().includes(query)) return category;
    if (synonyms.some(synonym => synonym.toLowerCase().includes(query) || query.includes(synonym.toLowerCase()))) {
      return category;
    }
  }
  return null;
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q")?.toLowerCase() || "";

  const matchedCategory = getCategoryFromQuery(query);

  // Search through products and categories
  const matchingProducts = allProducts.filter(
    product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.supplier.toLowerCase().includes(query) ||
      (matchedCategory && product.category === matchedCategory)
  );

  const matchingCategories = categories.filter(category =>
    matchesCategoryOrSynonyms(category, query)
  );

  const handleContactSupplier = (supplierName: string) => {
    toast({
      title: "Contact Request Sent",
      description: `Your inquiry has been sent to ${supplierName}. They will respond within 24 hours.`,
    });
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/category/${encodeURIComponent(category)}`);
  };

  const hasResults = matchingProducts.length > 0 || matchingCategories.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Search Results for "{searchParams.get("q")}"
          </h1>
          <p className="text-muted-foreground">
            {hasResults
              ? `Found ${matchingProducts.length} products and ${matchingCategories.length} categories`
              : "No results found"}
          </p>
        </div>

        {!hasResults ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <Search className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">No Results Found</h2>
            <p className="text-muted-foreground text-center max-w-md mb-6">
              We couldn't find any products or categories matching "{searchParams.get("q")}". 
              Try searching with different keywords or browse our categories.
            </p>
            <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/90">
              Browse All Categories
            </Button>
          </div>
        ) : (
          <>
            {/* Matching Categories */}
            {matchingCategories.length > 0 && (
              <div className="mb-10">
                <h2 className="text-xl font-semibold text-foreground mb-4">Matching Categories</h2>
                <div className="flex flex-wrap gap-3">
                  {matchingCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryClick(category)}
                      className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-sm font-medium transition-colors"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Matching Products */}
            {matchingProducts.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4">Products</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {matchingProducts.map((item) => (
                    <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300 bg-card">
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-1 mb-2">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium text-foreground">{item.rating}</span>
                        </div>
                        <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{item.name}</h3>
                        <p className="text-xs text-muted-foreground mb-1">{item.category}</p>
                        <p className="text-sm text-muted-foreground mb-2">{item.supplier}</p>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-lg font-bold text-primary">{item.price}</span>
                          <span className="text-xs text-muted-foreground">Min: {item.minOrder}</span>
                        </div>
                        <Button
                          onClick={() => handleContactSupplier(item.supplier)}
                          className="w-full bg-primary hover:bg-primary/90"
                          size="sm"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          Contact Supplier
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default SearchResults;
