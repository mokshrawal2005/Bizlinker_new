import { Card } from "@/components/ui/card";
import { Star, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import electronics1 from "@/assets/electronics-1.jpg";
import electronics2 from "@/assets/electronics-2.jpg";
import furniture1 from "@/assets/furniture-1.jpg";
import homeGarden1 from "@/assets/home-garden-1.jpg";
import homeGarden2 from "@/assets/home-garden-2.jpg";
import tools1 from "@/assets/tools-1.jpg";
import apparel1 from "@/assets/apparel-1.jpg";
import medical1 from "@/assets/medical-1.jpg";
import packaging1 from "@/assets/packaging-1.jpg";
import rawMaterials1 from "@/assets/raw-materials-1.jpg";
import vehicleParts1 from "@/assets/vehicle-parts-1.jpg";

const ProductShowcase = () => {
  const navigate = useNavigate();
  
  const sections = [
    {
      title: "Top Ranking",
      subtitle: "Hot selling",
      linkCategory: "Consumer Electronics",
      products: [
        { image: electronics1, rating: 4.8, name: "Consumer Electronics" },
        { image: furniture1, rating: 4.6, name: "Furniture" },
        { image: tools1, rating: 4.7, name: "Tools & Hardware" },
      ]
    },
    {
      title: "New Arrivals",
      subtitle: "125,000+ products added today",
      linkCategory: "Apparel & Accessories",
      products: [
        { image: apparel1, name: "Apparel & Accessories" },
        { image: homeGarden1, name: "Home & Garden" },
        { image: medical1, name: "Medical Supplies" },
      ]
    },
    {
      title: "Top Deals",
      subtitle: "180-day lowest price",
      linkCategory: "Vehicle Parts",
      products: [
        { image: vehicleParts1, name: "Vehicle Parts" },
        { image: packaging1, name: "Packaging" },
        { image: rawMaterials1, name: "Raw Materials" },
      ]
    }
  ];

  const handleViewMore = (category: string) => {
    navigate(`/category/${encodeURIComponent(category)}`);
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {sections.map((section, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{section.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{section.subtitle}</p>
                </div>
                <button 
                  onClick={() => handleViewMore(section.linkCategory)}
                  className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1"
                >
                  View more <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-4">
                {section.products.map((product, productIdx) => (
                  <Card 
                    key={productIdx}
                    className="overflow-hidden hover:shadow-card transition-all cursor-pointer group"
                  >
                    <div className="flex gap-4 p-4">
                      <div className="w-24 h-24 bg-muted rounded-lg flex-shrink-0 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        {product.rating && (
                          <div className="flex items-center gap-1 mb-2">
                            <div className="px-2 py-1 bg-primary/10 rounded text-sm font-semibold text-primary flex items-center gap-1">
                              <Star className="w-3 h-3 fill-current" />
                              {product.rating}
                            </div>
                          </div>
                        )}
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {product.name}
                        </h4>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
