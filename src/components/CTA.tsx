import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const benefits = [
  "No setup fees or hidden costs",
  "Connect with verified businesses",
  "Streamlined order management",
  "Real-time quotations and negotiations"
];

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-dark text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Content */}
          <div className="mb-12 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Ready to Transform Your B2B Operations?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Join thousands of businesses already growing with BizLinker. Start your free account today.
            </p>
          </div>

          {/* Benefits List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 text-left animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle className="w-6 h-6 flex-shrink-0 text-accent" />
                <span className="text-primary-foreground/90">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
            <Button 
              size="lg" 
              variant="accent"
              className="text-lg px-8 py-6 group"
            >
              Get Started Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline-light"
              className="text-lg px-8 py-6"
            >
              Schedule a Demo
            </Button>
          </div>

          {/* Trust Badge */}
          <p className="mt-8 text-sm text-primary-foreground/50">
            Trusted by 10,000+ businesses worldwide • Free to start
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
