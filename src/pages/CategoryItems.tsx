import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "@/hooks/use-toast";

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

// Machinery
import machinery1 from "@/assets/machinery-1.jpg";
import machinery2 from "@/assets/machinery-2.jpg";
import machinery3 from "@/assets/machinery-3.jpg";

// Home & Garden
import homeGarden1 from "@/assets/home-garden-1.jpg";
import homeGarden2 from "@/assets/home-garden-2.jpg";

// Lighting
import lighting1 from "@/assets/lighting-1.jpg";
import lighting2 from "@/assets/lighting-2.jpg";

// Tools
import tools1 from "@/assets/tools-1.jpg";
import tools2 from "@/assets/tools-2.jpg";

const categoryData: Record<string, any[]> = {
  "Furniture": [
    { id: 1, name: "Modern Office Desk", price: "$1,250", rating: 4.8, supplier: "Global Furniture Co.", image: categoryItem1, minOrder: "10 units" },
    { id: 2, name: "Ergonomic Office Chair", price: "$890", rating: 4.6, supplier: "Comfort Seating Ltd", image: categoryItem2, minOrder: "5 units" },
    { id: 3, name: "Contemporary Bookshelf Unit", price: "$2,100", rating: 4.9, supplier: "Elite Furniture", image: categoryItem3, minOrder: "20 units" },
    { id: 4, name: "Modern Living Room Sofa", price: "$650", rating: 4.5, supplier: "Reliable Home", image: categoryItem4, minOrder: "15 units" },
    { id: 5, name: "Dining Table Set", price: "$450", rating: 4.3, supplier: "Value Furniture", image: categoryItem5, minOrder: "50 units" },
    { id: 6, name: "Storage Cabinet System", price: "$1,800", rating: 4.7, supplier: "Premium Storage", image: categoryItem6, minOrder: "8 units" },
  ],
  "Consumer Electronics": [
    { id: 1, name: "Premium Business Laptop", price: "$1,850", rating: 4.9, supplier: "TechSource Global", image: electronics1, minOrder: "10 units" },
    { id: 2, name: "Enterprise Smartphone", price: "$1,250", rating: 4.7, supplier: "Mobile Tech Corp", image: electronics2, minOrder: "50 units" },
    { id: 3, name: "Wireless Headphones Pro", price: "$320", rating: 4.8, supplier: "Audio Excellence", image: electronics3, minOrder: "100 units" },
    { id: 4, name: "Business Tablet", price: "$890", rating: 4.6, supplier: "Global Electronics", image: electronics1, minOrder: "25 units" },
    { id: 5, name: "Smart Watch", price: "$450", rating: 4.5, supplier: "Wearable Tech Ltd", image: electronics2, minOrder: "200 units" },
    { id: 6, name: "Portable Power Bank", price: "$85", rating: 4.4, supplier: "Battery Solutions", image: electronics3, minOrder: "500 units" },
  ],
  "Industrial Machinery": [
    { id: 1, name: "CNC Metalworking Machine", price: "$45,000", rating: 4.9, supplier: "Industrial Tech Co.", image: machinery1, minOrder: "1 unit" },
    { id: 2, name: "Heavy Duty Industrial Pump", price: "$12,500", rating: 4.8, supplier: "Pump Systems Ltd", image: machinery2, minOrder: "5 units" },
    { id: 3, name: "Automated Conveyor System", price: "$28,000", rating: 4.7, supplier: "Factory Automation", image: machinery3, minOrder: "2 units" },
    { id: 4, name: "Hydraulic Press Machine", price: "$35,000", rating: 4.6, supplier: "Heavy Equipment", image: machinery1, minOrder: "1 unit" },
    { id: 5, name: "Industrial Air Compressor", price: "$8,900", rating: 4.5, supplier: "Air Systems Pro", image: machinery2, minOrder: "3 units" },
    { id: 6, name: "Packaging Machine", price: "$22,000", rating: 4.8, supplier: "Pack Solutions", image: machinery3, minOrder: "2 units" },
  ],
  "Home & Garden": [
    { id: 1, name: "Professional Garden Tool Set", price: "$180", rating: 4.7, supplier: "Garden Pros Ltd", image: homeGarden1, minOrder: "50 units" },
    { id: 2, name: "Outdoor Patio Furniture Set", price: "$1,250", rating: 4.8, supplier: "Outdoor Living Co.", image: homeGarden2, minOrder: "10 units" },
    { id: 3, name: "Garden Hose System", price: "$95", rating: 4.6, supplier: "Water Solutions", image: homeGarden1, minOrder: "100 units" },
    { id: 4, name: "BBQ Grill Professional", price: "$890", rating: 4.9, supplier: "Grill Masters", image: homeGarden2, minOrder: "20 units" },
    { id: 5, name: "Lawn Mower Electric", price: "$450", rating: 4.5, supplier: "Lawn Care Tech", image: homeGarden1, minOrder: "30 units" },
    { id: 6, name: "Garden Shed Kit", price: "$2,100", rating: 4.7, supplier: "Storage Structures", image: homeGarden2, minOrder: "5 units" },
  ],
  "Lighting": [
    { id: 1, name: "LED Bulb Pack (100pcs)", price: "$250", rating: 4.8, supplier: "LED Solutions", image: lighting1, minOrder: "10 packs" },
    { id: 2, name: "Modern Pendant Light", price: "$180", rating: 4.7, supplier: "Lighting Design Co.", image: lighting2, minOrder: "50 units" },
    { id: 3, name: "Industrial LED Strips", price: "$120", rating: 4.6, supplier: "Strip Lighting Pro", image: lighting1, minOrder: "100 meters" },
    { id: 4, name: "Smart Home Lighting Kit", price: "$450", rating: 4.9, supplier: "Smart Light Systems", image: lighting2, minOrder: "25 kits" },
    { id: 5, name: "Outdoor Security Lights", price: "$320", rating: 4.7, supplier: "Security Lighting", image: lighting1, minOrder: "40 units" },
    { id: 6, name: "Commercial Ceiling Lights", price: "$890", rating: 4.8, supplier: "Commercial Lighting", image: lighting2, minOrder: "20 units" },
  ],
  "Tools & Hardware": [
    { id: 1, name: "Professional Power Drill", price: "$280", rating: 4.9, supplier: "Power Tools Inc.", image: tools1, minOrder: "20 units" },
    { id: 2, name: "Socket Wrench Set Pro", price: "$450", rating: 4.8, supplier: "Tool Masters", image: tools2, minOrder: "30 sets" },
    { id: 3, name: "Cordless Impact Driver", price: "$320", rating: 4.7, supplier: "Electric Tools Co.", image: tools1, minOrder: "25 units" },
    { id: 4, name: "Mechanic's Tool Kit", price: "$890", rating: 4.9, supplier: "Professional Tools", image: tools2, minOrder: "15 kits" },
    { id: 5, name: "Angle Grinder Heavy Duty", price: "$180", rating: 4.6, supplier: "Industrial Tools", image: tools1, minOrder: "40 units" },
    { id: 6, name: "Precision Screwdriver Set", price: "$125", rating: 4.5, supplier: "Precision Tools Ltd", image: tools2, minOrder: "100 sets" },
  ],
};

const CategoryItems = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  const handleContactSupplier = (supplierName: string, productName: string) => {
    toast({
      title: "Contact Request Sent",
      description: `Your inquiry for "${productName}" from ${supplierName} has been submitted. They will contact you shortly.`,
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
            <Card key={item.id} className="overflow-hidden hover:shadow-card transition-all cursor-pointer group">
              <div className="aspect-square bg-muted relative overflow-hidden">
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
                    <Star className="w-4 h-4 fill-primary text-primary" />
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
                <Button 
                  className="w-full" 
                  size="sm"
                  onClick={() => handleContactSupplier(item.supplier, item.name)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Contact Supplier
                </Button>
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
