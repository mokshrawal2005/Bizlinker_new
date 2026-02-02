import { Card } from "@/components/ui/card";
import { 
  Shield, 
  Users, 
  Package, 
  FileText, 
  ShoppingCart, 
  Settings, 
  Filter,
  MessageSquare 
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "User Authentication",
    description: "Secure login with role-based access control for vendors, clients, and admins.",
  },
  {
    icon: Users,
    title: "Vendor Management",
    description: "Complete vendor profiles with business certifications and company details.",
  },
  {
    icon: Package,
    title: "Product Catalog",
    description: "Comprehensive product listings with specifications, pricing, and stock tracking.",
  },
  {
    icon: FileText,
    title: "Quotation & Negotiation",
    description: "Request quotes from multiple vendors and negotiate prices dynamically.",
  },
  {
    icon: ShoppingCart,
    title: "Order Management",
    description: "Track orders, generate invoices, and manage shipping details automatically.",
  },
  {
    icon: Settings,
    title: "Admin Panel",
    description: "Monitor site activity, manage users, and handle support requests efficiently.",
  },
  {
    icon: Filter,
    title: "Search & Filter",
    description: "Advanced search by category, price, vendor, and sort by relevance.",
  },
  {
    icon: MessageSquare,
    title: "Feedback & Support",
    description: "Built-in messaging, vendor ratings, and comprehensive support system.",
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Everything You Need for
            <span className="text-primary"> B2B Success</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed to streamline your business operations and accelerate growth.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 bg-card border-border animate-slide-up group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
