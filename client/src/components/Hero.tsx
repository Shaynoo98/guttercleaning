import { ArrowRight, Star, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/images/hero-gutter.jpg";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-secondary">
      <div className="absolute inset-0 z-0 bg-secondary" />

      <div className="container mx-auto px-4 relative z-10 py-20 md:py-32 lg:py-40">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-[0.9] mb-6 uppercase">
            Don't Let Clogged <span className="text-primary">Gutters</span> Ruin Your Home
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed">
            Professional vacuum gutter cleaning services. Fast, efficient, and mess-free. We protect your property from water damage with state-of-the-art equipment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="xl" className="h-14 px-8 bg-primary hover:bg-primary/90 text-white font-heading text-xl uppercase tracking-wide">
              Get Free Quote
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
            <Button size="xl" variant="outline" className="h-14 px-8 border-white/20 text-white hover:bg-white/10 hover:text-white font-heading text-xl uppercase tracking-wide">
              Our Services
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-white/80">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <p className="font-bold text-white uppercase text-sm">Fully Insured</p>
                <p className="text-xs">100% Coverage</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-primary" />
              <div>
                <p className="font-bold text-white uppercase text-sm">Quick Response</p>
                <p className="text-xs">Fast Turnaround</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-primary" />
              <div>
                <p className="font-bold text-white uppercase text-sm">5-Star Rated</p>
                <p className="text-xs">100+ Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
