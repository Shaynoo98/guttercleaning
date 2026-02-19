import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ServiceAreas from "@/components/ServiceAreas";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import trustedImage from "@assets/Screenshot_2026-02-19_144529_1771472739179.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative">
      <Navbar />
      <Hero />

      {/* About Teaser */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img src={trustedImage} alt="Professional Gutter Cleaner" className="w-full h-[400px] object-cover scale-110 translate-x-4" style={{ objectPosition: "70% center" }} />
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-black text-secondary uppercase mb-6">
                Your Trusted Gutter Cleaning Experts
              </h3>
              <p className="text-muted-foreground text-lg mb-4 leading-relaxed">
                In Touch Gutters was founded with a simple yet powerful idea: to provide the Yarra Valley region with a superior, safer, and more efficient gutter cleaning solution.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                What started as a small, local operation has grown into a trusted name, built on a foundation of reliability, professionalism, and a deep commitment to customer satisfaction.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-secondary">Fully Insured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-secondary">Safety First</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-secondary">Vacuum Technology</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-secondary">Local Team</span>
                </div>
              </div>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-lg uppercase">
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <ServiceAreas />
      <Contact />
      <Footer />

      {/* Floating Call Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <Button asChild size="lg" className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl">
          <a href="tel:0491167007" aria-label="Call Now">
            <Phone className="h-6 w-6" />
          </a>
        </Button>
      </div>
    </div>
  );
}
