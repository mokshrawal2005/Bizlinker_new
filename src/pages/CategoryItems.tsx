import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, MessageSquare, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "@/hooks/use-toast";
import { useDemoCart } from "@/contexts/DemoCartContext";
import { useAuth } from "@/hooks/useAuth";
import { useVendorInquiries } from "@/hooks/useVendorInquiries";
// Furniture
import categoryItem1 from "@/assets/category-item-1.jpg";
import categoryItem2 from "@/assets/category-item-2.jpg";
import categoryItem3 from "@/assets/category-item-3.jpg";
import categoryItem4 from "@/assets/category-item-4.jpg";
import categoryItem5 from "@/assets/category-item-5.jpg";
import categoryItem6 from "@/assets/category-item-6.jpg";

// Electronics
import electronics1 from "@/assets/electronics-1.jpg";
import electronics2 from "@/assets/electronics-2.jpg";
import electronics3 from "@/assets/electronics-3.jpg";

// Home & Garden
import homeGarden1 from "@/assets/home-garden-1.jpg";
import homeGarden2 from "@/assets/home-garden-2.jpg";

// Tools
import tools1 from "@/assets/tools-1.jpg";
import tools2 from "@/assets/tools-2.jpg";

// Apparel
import apparel1 from "@/assets/apparel-1.jpg";

// Medical
import medical1 from "@/assets/medical-1.jpg";

// Packaging
import packaging1 from "@/assets/packaging-1.jpg";

// Raw Materials
import rawMaterials1 from "@/assets/raw-materials-1.jpg";

// Vehicle Parts
import vehicleParts1 from "@/assets/vehicle-parts-1.jpg";

const categoryData: Record<string, any[]> = {
  "Apparel & Accessories": [
    { id: 1, name: "Business Blazer Collection", price: "$85", rating: 4.8, supplier: "Fashion Forward Ltd", image: apparel1, minOrder: "50 units" },
    { id: 2, name: "Leather Handbag Set", price: "$120", rating: 4.7, supplier: "Luxury Bags Co.", image: apparel1, minOrder: "30 units" },
    { id: 3, name: "Premium Silk Ties", price: "$45", rating: 4.9, supplier: "Executive Style", image: apparel1, minOrder: "100 units" },
    { id: 4, name: "Designer Sunglasses", price: "$65", rating: 4.6, supplier: "Eyewear Pro", image: apparel1, minOrder: "200 units" },
    { id: 5, name: "Cotton T-Shirt Bulk", price: "$12", rating: 4.5, supplier: "Apparel Source", image: apparel1, minOrder: "500 units" },
    { id: 6, name: "Winter Jacket Collection", price: "$150", rating: 4.8, supplier: "Outerwear Global", image: apparel1, minOrder: "25 units" },
  ],
  "Consumer Electronics": [
    { id: 1, name: "Premium Business Laptop", price: "$1,850", rating: 4.9, supplier: "TechSource Global", image: electronics1, minOrder: "10 units" },
    { id: 2, name: "Enterprise Smartphone", price: "$1,250", rating: 4.7, supplier: "Mobile Tech Corp", image: electronics2, minOrder: "50 units" },
    { id: 3, name: "Wireless Headphones Pro", price: "$320", rating: 4.8, supplier: "Audio Excellence", image: electronics3, minOrder: "100 units" },
    { id: 4, name: "Business Tablet", price: "$890", rating: 4.6, supplier: "Global Electronics", image: electronics1, minOrder: "25 units" },
    { id: 5, name: "Smart Watch", price: "$450", rating: 4.5, supplier: "Wearable Tech Ltd", image: electronics2, minOrder: "200 units" },
    { id: 6, name: "Portable Power Bank", price: "$85", rating: 4.4, supplier: "Battery Solutions", image: electronics3, minOrder: "500 units" },
  ],
  "Furniture": [
    { id: 1, name: "Modern Office Desk", price: "$1,250", rating: 4.8, supplier: "Global Furniture Co.", image: categoryItem1, minOrder: "10 units" },
    { id: 2, name: "Ergonomic Office Chair", price: "$890", rating: 4.6, supplier: "Comfort Seating Ltd", image: categoryItem2, minOrder: "5 units" },
    { id: 3, name: "Contemporary Bookshelf Unit", price: "$2,100", rating: 4.9, supplier: "Elite Furniture", image: categoryItem3, minOrder: "20 units" },
    { id: 4, name: "Modern Living Room Sofa", price: "$650", rating: 4.5, supplier: "Reliable Home", image: categoryItem4, minOrder: "15 units" },
    { id: 5, name: "Dining Table Set", price: "$450", rating: 4.3, supplier: "Value Furniture", image: categoryItem5, minOrder: "50 units" },
    { id: 6, name: "Storage Cabinet System", price: "$1,800", rating: 4.7, supplier: "Premium Storage", image: categoryItem6, minOrder: "8 units" },
  ],
  "Home & Garden": [
    { id: 1, name: "Professional Garden Tool Set", price: "$180", rating: 4.7, supplier: "Garden Pros Ltd", image: homeGarden1, minOrder: "50 units" },
    { id: 2, name: "Outdoor Patio Furniture Set", price: "$1,250", rating: 4.8, supplier: "Outdoor Living Co.", image: homeGarden2, minOrder: "10 units" },
    { id: 3, name: "Garden Hose System", price: "$95", rating: 4.6, supplier: "Water Solutions", image: homeGarden1, minOrder: "100 units" },
    { id: 4, name: "BBQ Grill Professional", price: "$890", rating: 4.9, supplier: "Grill Masters", image: homeGarden2, minOrder: "20 units" },
    { id: 5, name: "Lawn Mower Electric", price: "$450", rating: 4.5, supplier: "Lawn Care Tech", image: homeGarden1, minOrder: "30 units" },
    { id: 6, name: "Garden Shed Kit", price: "$2,100", rating: 4.7, supplier: "Storage Structures", image: homeGarden2, minOrder: "5 units" },
  ],
  "Medical Supplies": [
    { id: 1, name: "Surgical Mask Box (1000pcs)", price: "$85", rating: 4.9, supplier: "Medical Essentials", image: medical1, minOrder: "100 boxes" },
    { id: 2, name: "Digital Stethoscope", price: "$250", rating: 4.8, supplier: "Healthcare Devices", image: medical1, minOrder: "20 units" },
    { id: 3, name: "Disposable Gloves Bulk", price: "$45", rating: 4.7, supplier: "Safety Medical Co.", image: medical1, minOrder: "500 boxes" },
    { id: 4, name: "Blood Pressure Monitor", price: "$120", rating: 4.6, supplier: "Vital Signs Tech", image: medical1, minOrder: "50 units" },
    { id: 5, name: "First Aid Kit Professional", price: "$65", rating: 4.8, supplier: "Emergency Supplies", image: medical1, minOrder: "100 kits" },
    { id: 6, name: "Medical Scrubs Set", price: "$35", rating: 4.5, supplier: "Healthcare Apparel", image: medical1, minOrder: "200 sets" },
  ],
  "Packaging": [
    { id: 1, name: "Corrugated Box Bundle", price: "$120", rating: 4.8, supplier: "Box Solutions Ltd", image: packaging1, minOrder: "500 units" },
    { id: 2, name: "Bubble Wrap Roll (100m)", price: "$45", rating: 4.7, supplier: "Protective Pack Co.", image: packaging1, minOrder: "50 rolls" },
    { id: 3, name: "Shipping Tape Industrial", price: "$25", rating: 4.6, supplier: "Tape Masters", image: packaging1, minOrder: "200 rolls" },
    { id: 4, name: "Custom Printed Boxes", price: "$350", rating: 4.9, supplier: "Brand Packaging", image: packaging1, minOrder: "1000 units" },
    { id: 5, name: "Packing Peanuts Bulk", price: "$85", rating: 4.5, supplier: "Fill Solutions", image: packaging1, minOrder: "20 bags" },
    { id: 6, name: "Stretch Wrap Film", price: "$65", rating: 4.7, supplier: "Industrial Wrap Co.", image: packaging1, minOrder: "100 rolls" },
  ],
  "Raw Materials": [
    { id: 1, name: "Steel Sheet Coil", price: "$2,500", rating: 4.9, supplier: "Steel Works Global", image: rawMaterials1, minOrder: "10 tons" },
    { id: 2, name: "Aluminum Ingots", price: "$1,800", rating: 4.8, supplier: "Metal Source Ltd", image: rawMaterials1, minOrder: "5 tons" },
    { id: 3, name: "Copper Wire Rod", price: "$3,200", rating: 4.7, supplier: "Conductor Materials", image: rawMaterials1, minOrder: "2 tons" },
    { id: 4, name: "Plastic Resin Pellets", price: "$950", rating: 4.6, supplier: "Polymer Tech", image: rawMaterials1, minOrder: "50 bags" },
    { id: 5, name: "Carbon Steel Plate", price: "$1,500", rating: 4.8, supplier: "Industrial Metals", image: rawMaterials1, minOrder: "20 sheets" },
    { id: 6, name: "Stainless Steel Bar", price: "$2,100", rating: 4.7, supplier: "Premium Alloys", image: rawMaterials1, minOrder: "100 bars" },
  ],
  "Tools & Hardware": [
    { id: 1, name: "Professional Power Drill", price: "$280", rating: 4.9, supplier: "Power Tools Inc.", image: tools1, minOrder: "20 units" },
    { id: 2, name: "Socket Wrench Set Pro", price: "$450", rating: 4.8, supplier: "Tool Masters", image: tools2, minOrder: "30 sets" },
    { id: 3, name: "Cordless Impact Driver", price: "$320", rating: 4.7, supplier: "Electric Tools Co.", image: tools1, minOrder: "25 units" },
    { id: 4, name: "Mechanic's Tool Kit", price: "$890", rating: 4.9, supplier: "Professional Tools", image: tools2, minOrder: "15 kits" },
    { id: 5, name: "Angle Grinder Heavy Duty", price: "$180", rating: 4.6, supplier: "Industrial Tools", image: tools1, minOrder: "40 units" },
    { id: 6, name: "Precision Screwdriver Set", price: "$125", rating: 4.5, supplier: "Precision Tools Ltd", image: tools2, minOrder: "100 sets" },
  ],
  "Vehicle Parts": [
    { id: 1, name: "Brake Pad Set Premium", price: "$85", rating: 4.9, supplier: "Auto Parts Global", image: vehicleParts1, minOrder: "100 sets" },
    { id: 2, name: "Engine Oil Filter Bulk", price: "$15", rating: 4.7, supplier: "Filter Solutions", image: vehicleParts1, minOrder: "500 units" },
    { id: 3, name: "Car Battery Heavy Duty", price: "$120", rating: 4.8, supplier: "Power Auto Co.", image: vehicleParts1, minOrder: "50 units" },
    { id: 4, name: "Spark Plug Set (8pcs)", price: "$45", rating: 4.6, supplier: "Ignition Tech", image: vehicleParts1, minOrder: "200 sets" },
    { id: 5, name: "Suspension Components", price: "$350", rating: 4.8, supplier: "Ride Systems", image: vehicleParts1, minOrder: "30 sets" },
    { id: 6, name: "Transmission Fluid (Case)", price: "$95", rating: 4.7, supplier: "Fluid Masters", image: vehicleParts1, minOrder: "100 cases" },
  ],
};

// Helper function to parse minimum order quantity
const parseMinOrder = (minOrder: string): number => {
  const match = minOrder.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 1;
};

// Helper to parse price string to number
const parsePrice = (price: string): number => {
  return parseFloat(price.replace(/[^0-9.]/g, "")) || 0;
};

const CategoryItems = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const { addItem } = useDemoCart();
  const { user } = useAuth();
  const { createInquiry } = useVendorInquiries();
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const handleContactSupplier = async (supplierName: string, productName: string) => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to contact suppliers",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }
    
    await createInquiry(supplierName, productName, categoryName);
  };

  const getQuantity = (itemId: number, minOrder: string) => {
    const minQty = parseMinOrder(minOrder);
    return quantities[itemId] ?? minQty;
  };

  const handleQuantityChange = (itemId: number, minOrder: string, delta: number) => {
    const minQty = parseMinOrder(minOrder);
    const currentQty = getQuantity(itemId, minOrder);
    const newQty = currentQty + delta;

    if (newQty < minQty) {
      toast({
        title: "Minimum quantity required",
        description: `You must buy at least ${minQty} units for this product.`,
        variant: "destructive",
      });
      return;
    }

    setQuantities(prev => ({ ...prev, [itemId]: newQty }));
  };

  const handleAddToCart = (item: any) => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to add items to cart",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    const quantity = getQuantity(item.id, item.minOrder);
    const minQty = parseMinOrder(item.minOrder);
    
    addItem({
      name: item.name,
      price: parsePrice(item.price),
      quantity,
      minOrder: minQty,
      supplier: item.supplier,
      image: item.image,
      category: categoryName || "General",
    });
  };

  // Get items for this category or use default
  const items = categoryData[categoryName || ""] || [
    { id: 1, name: "Premium Product A", price: "$1,250", rating: 4.8, supplier: "Global Supplies Co.", image: categoryItem1, minOrder: "10 units" },
    { id: 2, name: "Professional Product B", price: "$890", rating: 4.6, supplier: "TechPro Manufacturing", image: categoryItem2, minOrder: "5 units" },
    { id: 3, name: "Advanced Product C", price: "$2,100", rating: 4.9, supplier: "Elite Industries", image: categoryItem3, minOrder: "20 units" },
    { id: 4, name: "Standard Product D", price: "$650", rating: 4.5, supplier: "Reliable Traders", image: categoryItem4, minOrder: "15 units" },
    { id: 5, name: "Economy Product E", price: "$450", rating: 4.3, supplier: "Value Source Ltd", image: categoryItem5, minOrder: "50 units" },
    { id: 6, name: "Deluxe Product F", price: "$1,800", rating: 4.7, supplier: "Premium Partners", image: categoryItem6, minOrder: "8 units" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Categories
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            {categoryName}
          </h1>
          <p className="text-muted-foreground">
            Explore thousands of verified suppliers and products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-elevated transition-all cursor-pointer group bg-card">
              <div className="aspect-square bg-secondary relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {item.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{item.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {item.supplier}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-2xl font-bold text-primary">
                    {item.price}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Min: {item.minOrder}
                  </div>
                </div>
                {/* Quantity Controls */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">Quantity:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuantityChange(item.id, item.minOrder, -1);
                      }}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">
                      {getQuantity(item.id, item.minOrder)}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleQuantityChange(item.id, item.minOrder, 1);
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(item);
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button 
                    variant="outline"
                    className="flex-1" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleContactSupplier(item.supplier, item.name);
                    }}
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryItems;
