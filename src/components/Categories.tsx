import { Package, Laptop, Wrench, Shirt, Factory, Briefcase, Home, Lightbulb, Car, Hammer, Box, Baby, Building, Utensils, Pill, Sofa } from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Consumer Electronics", icon: Laptop },
  { name: "Industrial Machinery", icon: Factory },
  { name: "Home & Garden", icon: Home },
  { name: "Apparel & Accessories", icon: Shirt },
  { name: "Business Services", icon: Briefcase },
  { name: "Lighting", icon: Lightbulb },
  { name: "Vehicle Parts", icon: Car },
  { name: "Tools & Hardware", icon: Hammer },
  { name: "Packaging", icon: Box },
  { name: "Mother & Kids", icon: Baby },
  { name: "Construction", icon: Building },
  { name: "Food & Beverage", icon: Utensils },
  { name: "Medical Supplies", icon: Pill },
  { name: "Furniture", icon: Sofa },
  { name: "Electrical Equipment", icon: Wrench },
  { name: "Raw Materials", icon: Package },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Explore Millions of Offerings Tailored to Your Business Needs
          </h2>
          <div className="flex flex-wrap gap-8 text-center mt-8">
            <div>
              <div className="text-4xl font-bold text-accent mb-1">200K+</div>
              <div className="text-sm text-muted-foreground">suppliers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-1">200M+</div>
              <div className="text-sm text-muted-foreground">products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-1">5,900</div>
              <div className="text-sm text-muted-foreground">product categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-1">200+</div>
              <div className="text-sm text-muted-foreground">countries and regions</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.name}
                onClick={() => navigate(`/category/${encodeURIComponent(category.name)}`)}
                className="flex flex-col items-center gap-3 p-4 rounded-full hover:bg-primary/5 transition-all group"
              >
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all">
                  <Icon className="w-9 h-9 text-primary" />
                </div>
                <span className="text-xs text-center text-foreground font-medium leading-tight">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
