import { Card } from "@/components/ui/card";
import { Star, ArrowRight } from "lucide-react";

const ProductShowcase = () => {
  const sections = [
    {
      title: "Top Ranking",
      subtitle: "Hot selling",
      products: [
        { image: "/placeholder.svg", rating: 4.4, name: "Industrial Equipment" },
        { image: "/placeholder.svg", rating: 4.6, name: "Electronic Components" },
        { image: "/placeholder.svg", rating: 4.8, name: "Safety Supplies" },
      ]
    },
    {
      title: "New Arrivals",
      subtitle: "125,000+ products added today",
      products: [
        { image: "/placeholder.svg", name: "Fragrance Diffusers" },
        { image: "/placeholder.svg", name: "Concrete Mixer" },
        { image: "/placeholder.svg", name: "Kitchen Sink Set" },
      ]
    },
    {
      title: "Top Deals",
      subtitle: "180-day lowest price",
      products: [
        { image: "/placeholder.svg", name: "Laptop Computers" },
        { image: "/placeholder.svg", name: "Washing Machines" },
        { image: "/placeholder.svg", name: "Power Tools" },
      ]
    }
  ];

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
                <button className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1">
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
