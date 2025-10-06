import { Button } from "@/components/ui/button";
import { Menu, X, Briefcase } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-card">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-primary">BizLinker</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-primary transition-colors font-medium">
              Features
            </a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors font-medium">
              How It Works
            </a>
            <a href="#pricing" className="text-foreground hover:text-primary transition-colors font-medium">
              Pricing
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="font-medium" onClick={() => navigate("/auth")}>
              Sign In
            </Button>
            <Button className="bg-gradient-primary hover:opacity-90 transition-all shadow-card" onClick={() => navigate("/auth")}>
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-4">
              <a 
                href="#features" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                How It Works
              </a>
              <a 
                href="#pricing" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </a>
              <a 
                href="#contact" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-muted rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
              <div className="flex flex-col gap-2 px-4 pt-4 border-t border-border/50">
                <Button variant="ghost" className="w-full" onClick={() => navigate("/auth")}>Sign In</Button>
                <Button className="w-full bg-gradient-primary hover:opacity-90" onClick={() => navigate("/auth")}>Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
