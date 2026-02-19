import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { CheckCircle2, ArrowRight, Star, Shield, Users, Zap, Eye, Wrench } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import heroGutter from "@/assets/images/hero-gutter.jpg";
import workerImage from "@/assets/images/worker.jpg";

export default function About() {
  const values = [
    { icon: <Shield className="w-6 h-6 text-primary" />, title: "Integrity", description: "Operating with honesty and transparency in all our dealings." },
    { icon: <Star className="w-6 h-6 text-primary" />, title: "Excellence", description: "Delivering the highest quality service and results every time." },
    { icon: <Eye className="w-6 h-6 text-primary" />, title: "Safety", description: "Prioritizing the safety of our team and your property." },
    { icon: <Users className="w-6 h-6 text-primary" />, title: "Customer Focus", description: "Putting our clients' needs first and ensuring their satisfaction." },
    { icon: <Zap className="w-6 h-6 text-primary" />, title: "Innovation", description: "Utilizing advanced technology like vacuum systems for superior cleaning." },
    { icon: <Wrench className="w-6 h-6 text-primary" />, title: "Reliability", description: "Being punctual, dependable, and consistent in our service delivery." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroGutter} alt="Gutter Cleaning" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase leading-tight mb-4">
            About In Touch Gutters
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Our story, our mission, and the values that drive us to deliver exceptional service.
          </p>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
              <div className="md:w-2/5">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <img src={workerImage} alt="Our Team" className="w-full h-80 object-cover" />
                </div>
              </div>
              <div className="md:w-3/5">
                <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">Who We Are</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-black text-secondary uppercase mb-6">Our Story</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Intouch Vacuum Gutter Cleaning was founded with a simple yet powerful idea: to provide the Yarra Valley region with a superior, safer, and more efficient gutter cleaning solution. Frustrated by the mess and limitations of traditional methods, our founder envisioned a service that leveraged cutting-edge vacuum technology to deliver truly spotless results without the hassle.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  What started as a small, local operation has grown into a trusted name, built on a foundation of reliability, professionalism, and a deep commitment to customer satisfaction. We believe that clean gutters are essential for protecting your home, and we take pride in offering a service that not only solves immediate problems but also contributes to the long-term health of your property.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we continue to innovate and expand our services, always staying true to our core promise: to keep your gutters in touch with optimal performance, ensuring peace of mind for every homeowner and business in our community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">Our Purpose</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-black text-secondary uppercase">Our Mission</h3>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-border">
              <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
                Our mission is to protect homes and businesses in the Yarra Valley by providing the most effective, safe, and environmentally responsible gutter cleaning and maintenance services. We strive to exceed customer expectations through our advanced vacuum technology, skilled team, and unwavering commitment to quality and integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">What We Stand For</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-black text-secondary uppercase">Our Values</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, i) => (
                <div key={i} className="bg-muted rounded-xl p-6 border border-border hover:shadow-lg transition-shadow">
                  <div className="bg-white p-3 rounded-full w-fit mb-4 shadow-sm">
                    {value.icon}
                  </div>
                  <h4 className="font-heading font-bold text-lg text-secondary uppercase mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-heading font-black text-white uppercase mb-4">
            Ready to Work With Us?
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Get in touch today for a free, no-obligation quote. We're here to protect your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-lg uppercase">
              <a href="#contact">Get Free Quote</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white font-heading text-lg uppercase">
              <Link href="/">
                View Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
}
