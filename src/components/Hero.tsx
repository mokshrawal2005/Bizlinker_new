import { Button } from "@/components/ui/button";
import { Search, Camera } from "lucide-react";
import heroImage from "@/assets/hero-business.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Business professionals collaborating" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/70 to-primary/80" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-5xl mx-auto animate-fade-in">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight text-white text-center">
            The Leading B2B eCommerce Platform
            <br />
            <span className="text-white/90">for Global Trade</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/90 mb-10 text-center max-w-3xl mx-auto">
            Connect with verified suppliers, manufacturers, and wholesalers worldwide
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex gap-2 bg-white rounded-full shadow-elevated p-2">
              <div className="flex-1 flex items-center">
                <input 
                  type="text" 
                  placeholder="Search products, categories, suppliers..."
                  className="flex-1 px-6 py-4 text-lg bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <button className="p-3 hover:bg-muted rounded-full transition-colors">
                <Camera className="w-6 h-6 text-muted-foreground" />
              </button>
              <Button size="lg" className="rounded-full px-8 py-6 bg-accent hover:bg-accent/90 text-white">
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </div>

          {/* Frequently Searched */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-white/90">
            <span className="text-sm font-medium">Frequently searched:</span>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors backdrop-blur-sm">
              Electronics
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors backdrop-blur-sm">
              Industrial Equipment
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors backdrop-blur-sm">
              Textiles
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors backdrop-blur-sm">
              Packaging
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
