import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import categoryItem1 from "@/assets/category-item-1.jpg";
import categoryItem2 from "@/assets/category-item-2.jpg";
import categoryItem3 from "@/assets/category-item-3.jpg";
import categoryItem4 from "@/assets/category-item-4.jpg";
import categoryItem5 from "@/assets/category-item-5.jpg";
import categoryItem6 from "@/assets/category-item-6.jpg";

const CategoryItems = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  // Sample items for demonstration
  const items = [
    { id: 1, name: "Premium Industrial Grade Equipment", price: "$1,250", rating: 4.8, supplier: "Global Supplies Co.", image: categoryItem1, minOrder: "10 units" },
    { id: 2, name: "Professional Series Tool Set", price: "$890", rating: 4.6, supplier: "TechPro Manufacturing", image: categoryItem2, minOrder: "5 units" },
    { id: 3, name: "Advanced Component Package", price: "$2,100", rating: 4.9, supplier: "Elite Industries", image: categoryItem3, minOrder: "20 units" },
    { id: 4, name: "Standard Quality Product Line", price: "$650", rating: 4.5, supplier: "Reliable Traders", image: categoryItem4, minOrder: "15 units" },
    { id: 5, name: "Economy Bulk Option", price: "$450", rating: 4.3, supplier: "Value Source Ltd", image: categoryItem5, minOrder: "50 units" },
    { id: 6, name: "Deluxe Professional Package", price: "$1,800", rating: 4.7, supplier: "Premium Partners", image: categoryItem6, minOrder: "8 units" },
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
                <Button className="w-full" size="sm">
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
