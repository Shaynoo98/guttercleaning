import { Home, Building2, Zap, ShieldCheck, Droplets, Hammer, Sun, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import domesticImg from "@assets/domestic-gutter-cleaning_1771471820117.jpeg";
import commercialImg from "@assets/commercial-gutter-cleaning_1771471849193.jpeg";
import vacuumImg from "@assets/vacuum-gutter-cleaning_1771471872733.jpeg";
import gutterGuardImg from "@assets/gutter-guard-installation_1771471896861.jpeg";
import downpipeImg from "@assets/downpipe-cleaning_1771471975283.jpeg";
import roofRepairsImg from "@assets/minor-roof-repairs_1771471923481.jpeg";
import solarImg from "@assets/solar-panel-cleaning_1771471948606.jpeg";

export default function Services() {
  const services = [
    {
      title: "Domestic Cleaning",
      slug: "domestic-gutter-cleaning",
      description: "Thorough vacuum cleaning for residential gutters, protecting your home from water damage.",
      icon: <Home className="w-10 h-10 text-primary" />,
      image: domesticImg,
    },
    {
      title: "Commercial Cleaning",
      slug: "commercial-gutter-cleaning",
      description: "Large-scale gutter cleaning solutions for businesses, ensuring optimal drainage.",
      icon: <Building2 className="w-10 h-10 text-primary" />,
      image: commercialImg,
    },
    {
      title: "Vacuum Cleaning",
      slug: "vacuum-gutter-cleaning",
      description: "Advanced vacuum system provides a mess-free, efficient, and safe way to clear debris.",
      icon: <Zap className="w-10 h-10 text-primary" />,
      image: vacuumImg,
    },
    {
      title: "Gutter Guard",
      slug: "gutter-guard-installation",
      description: "Professional installation of high-quality gutter guards to prevent future blockages.",
      icon: <ShieldCheck className="w-10 h-10 text-primary" />,
      image: gutterGuardImg,
    },
    {
      title: "Downpipe Cleaning",
      slug: "downpipe-cleaning",
      description: "Ensuring clear and functional downpipes to prevent overflows and foundation damage.",
      icon: <Droplets className="w-10 h-10 text-primary" />,
      image: downpipeImg,
    },
    {
      title: "Minor Roof Repairs",
      slug: "minor-roof-repairs",
      description: "Addressing small leaks, damaged tiles, and other minor roof issues.",
      icon: <Hammer className="w-10 h-10 text-primary" />,
      image: roofRepairsImg,
    },
    {
      title: "Solar Panel Cleaning",
      slug: "solar-panel-cleaning",
      description: "Professional cleaning to maximise your solar panels' efficiency and energy output.",
      icon: <Sun className="w-10 h-10 text-primary" />,
      image: solarImg,
    },
  ];

  return (
    <section id="services" className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-heading font-black text-secondary uppercase mb-6">
            Professional Gutter Services
          </h3>
          <p className="text-muted-foreground text-lg">
            We use state-of-the-art vacuum technology to ensure your gutters are spotless, flowing freely, and protecting your property.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link key={index} href={`/services/${service.slug}`} className="block h-full">
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group h-full cursor-pointer">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-secondary/20 group-hover:bg-secondary/0 transition-colors z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md z-20">
                    {service.icon}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-heading uppercase font-bold text-secondary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">
                    {service.description}
                  </CardDescription>
                  <div className="flex items-center text-primary font-heading font-bold uppercase text-sm group-hover:gap-2 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
