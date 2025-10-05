import { Button } from "@/components/ui/button";
import { UserPlus, Search, FileCheck, Truck, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up as a vendor or client with secure authentication",
    number: "01"
  },
  {
    icon: Search,
    title: "Browse Products",
    description: "Search through thousands of products and vendors",
    number: "02"
  },
  {
    icon: FileCheck,
    title: "Request Quote",
    description: "Get quotes from multiple vendors and negotiate prices",
    number: "03"
  },
  {
    icon: Truck,
    title: "Track Orders",
    description: "Place orders and track delivery in real-time",
    number: "04"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            How <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">BizLinker</span> Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Get started in minutes and streamline your B2B operations with our simple 4-step process.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connection Lines (hidden on mobile) */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />
            
            {steps.map((step, index) => (
              <div 
                key={index} 
                className="relative animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Step Card */}
                <div className="relative z-10 text-center group">
                  {/* Number Badge */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-elevated">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mt-12 mb-6 flex justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-10 h-10 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {/* Arrow (hidden on last item and mobile) */}
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-16 -right-4 w-8 h-8 text-primary/30" />
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <Button 
              size="lg" 
              className="bg-gradient-accent hover:opacity-90 transition-all text-lg px-8 py-6 shadow-elevated"
            >
              Start Your Journey
              <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
