import { Button } from "@/components/ui/button";
import { Menu, X, Briefcase, ShoppingCart, LogOut, User, Crown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { Badge } from "@/components/ui/badge";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { user, role, loading, signOut } = useAuth();
  const { cartCount } = useCart();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shadow-card">
                <Briefcase className="w-6 h-6 text-primary-foreground" />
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
            {loading ? (
              <div className="w-8 h-8 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
            ) : user ? (
              <>
                {role === "admin" && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="gap-2"
                    onClick={() => navigate("/admin")}
                  >
                    <Crown className="w-4 h-4 text-accent" />
                    Admin
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative"
                  onClick={() => navigate("/dashboard")}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent text-accent-foreground">
                      {cartCount}
                    </Badge>
                  )}
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => navigate("/dashboard")}
                >
                  <User className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={handleSignOut}>
                  <LogOut className="w-5 h-5" />
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" className="font-medium" onClick={() => navigate("/auth")}>
                  Sign In
                </Button>
                <Button variant="accent" onClick={() => navigate("/auth")}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              <a 
                href="#features" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-secondary rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                Features
              </a>
              <a 
                href="#how-it-works" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-secondary rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                How It Works
              </a>
              <a 
                href="#pricing" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-secondary rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </a>
              <a 
                href="#contact" 
                className="px-4 py-2 text-foreground hover:text-primary hover:bg-secondary rounded-lg transition-all font-medium"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
              <div className="flex flex-col gap-2 px-4 pt-4 border-t border-border">
                {user ? (
                  <>
                    {role === "admin" && (
                      <Button 
                        variant="outline" 
                        className="w-full justify-start gap-2" 
                        onClick={() => { navigate("/admin"); setIsOpen(false); }}
                      >
                        <Crown className="w-5 h-5 text-accent" />
                        Admin Panel
                      </Button>
                    )}
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start gap-2" 
                      onClick={() => { navigate("/dashboard"); setIsOpen(false); }}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Dashboard
                      {cartCount > 0 && (
                        <Badge className="ml-auto bg-accent text-accent-foreground">{cartCount}</Badge>
                      )}
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start gap-2" 
                      onClick={() => { handleSignOut(); setIsOpen(false); }}
                    >
                      <LogOut className="w-5 h-5" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" className="w-full" onClick={() => navigate("/auth")}>Sign In</Button>
                    <Button variant="accent" className="w-full" onClick={() => navigate("/auth")}>Get Started</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
