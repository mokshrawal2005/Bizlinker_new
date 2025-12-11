import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, Camera } from "lucide-react";
import heroImage from "@/assets/hero-business.jpg";

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleQuickSearch = (term: string) => {
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Business professionals collaborating" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark/95 to-primary/80" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-5xl mx-auto animate-fade-in">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight text-primary-foreground text-center">
            The Leading B2B eCommerce Platform<br />
            <span className="text-accent">for Trade</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-primary-foreground/80 mb-10 text-center max-w-3xl mx-auto">
            Connect with verified suppliers, manufacturers, and wholesalers
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="flex gap-2 bg-card rounded-full shadow-elevated p-2">
              <div className="flex-1 flex items-center">
                <input
                  type="text"
                  placeholder="Search products, categories, suppliers..."
                  className="flex-1 px-6 py-4 text-lg bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <button className="p-3 hover:bg-secondary rounded-full transition-colors">
                <Camera className="w-6 h-6 text-muted-foreground" />
              </button>
              <Button
                size="lg"
                variant="accent"
                className="rounded-full px-8 py-6"
                onClick={handleSearch}
              >
                <Search className="mr-2 h-5 w-5" />
                Search
              </Button>
            </div>
          </div>

          {/* Frequently Searched */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-primary-foreground/80">
            <span className="text-sm font-medium">Frequently searched:</span>
            <button
              onClick={() => handleQuickSearch("Electronics")}
              className="px-4 py-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 rounded-full text-sm transition-colors backdrop-blur-sm text-primary-foreground"
            >
              Electronics
            </button>
            <button
              onClick={() => handleQuickSearch("Textiles")}
              className="px-4 py-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 rounded-full text-sm transition-colors backdrop-blur-sm text-primary-foreground"
            >
              Textiles
            </button>
            <button
              onClick={() => handleQuickSearch("Packaging")}
              className="px-4 py-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 border border-primary-foreground/20 rounded-full text-sm transition-colors backdrop-blur-sm text-primary-foreground"
            >
              Packaging
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
