import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft, Phone } from "lucide-react";
import { Link, useParams } from "wouter";
import domesticImg from "@assets/domestic-gutter-cleaning_1771471820117.jpeg";
import commercialImg from "@assets/commercial-gutter-cleaning_1771471849193.jpeg";
import vacuumImg from "@assets/vacuum-gutter-cleaning_1771471872733.jpeg";
import gutterGuardImg from "@assets/gutter-guard-installation_1771471896861.jpeg";
import downpipeImg from "@assets/downpipe-cleaning_1771471975283.jpeg";
import roofRepairsImg from "@assets/minor-roof-repairs_1771471923481.jpeg";
import solarImg from "@assets/solar-panel-cleaning_1771471948606.jpeg";

interface ServiceData {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  benefits: string[];
  image: string;
}

const services: Record<string, ServiceData> = {
  "domestic-gutter-cleaning": {
    title: "Domestic Gutter Cleaning",
    subtitle: "Keep Your Home Safe From Water Damage",
    description:
      "Your home is your biggest investment, and clogged gutters are one of the most common causes of preventable water damage. Our domestic gutter cleaning service uses professional-grade vacuum equipment to thoroughly remove all leaves, dirt, and debris from your gutters and downpipes. We leave your property spotless — no mess on your lawn or garden beds.",
    details: [
      "We inspect all gutters and downpipes for blockages, damage, and wear.",
      "Our powerful vacuum system removes all debris without spreading mess across your property.",
      "We flush downpipes to ensure water flows freely from roof to drain.",
      "After cleaning, we provide a brief report on the condition of your gutters and any issues we've spotted.",
      "We recommend regular cleaning every 6–12 months depending on the tree cover around your home.",
    ],
    benefits: [
      "Prevents water damage to walls, ceilings, and foundations",
      "Reduces the risk of pest infestations in blocked gutters",
      "Extends the lifespan of your guttering system",
      "Mess-free cleaning with our vacuum technology",
      "Fully insured for your peace of mind",
    ],
    image: domesticImg,
  },
  "commercial-gutter-cleaning": {
    title: "Commercial Gutter Cleaning",
    subtitle: "Reliable Gutter Maintenance for Your Business",
    description:
      "Commercial properties need reliable, scheduled gutter maintenance to avoid costly water damage and compliance issues. Whether you manage a warehouse, office block, retail space, or strata property, our team has the equipment and experience to handle large-scale gutter cleaning jobs efficiently. We work around your business hours to minimise disruption.",
    details: [
      "We service warehouses, office buildings, shopping centres, schools, and strata complexes.",
      "Our team carries all required safety certifications and insurance for commercial work.",
      "We can set up regular maintenance schedules — monthly, quarterly, or bi-annually.",
      "Large-capacity vacuum systems allow us to clear high volumes of debris quickly.",
      "We provide detailed reports and before/after photos for property managers.",
    ],
    benefits: [
      "Protects your commercial property from water damage claims",
      "Keeps your building compliant with maintenance standards",
      "Flexible scheduling to suit your business operations",
      "Scalable service for any size property",
      "Detailed reporting for property management records",
    ],
    image: commercialImg,
  },
  "vacuum-gutter-cleaning": {
    title: "Vacuum Gutter Cleaning",
    subtitle: "The Cleanest Way to Clean Your Gutters",
    description:
      "Traditional gutter cleaning methods scatter debris across your roof, garden, and driveway. Our vacuum gutter cleaning system changes the game — we use high-powered industrial vacuums to suck all leaves, silt, and debris directly out of your gutters. Nothing falls on the ground, nothing gets left behind. It's faster, cleaner, and more thorough than the old-fashioned scoop-and-drop method.",
    details: [
      "Industrial-grade vacuum equipment with long-reach hoses for safe ground-level or ladder-based operation.",
      "Effectively removes wet leaves, dried silt, moss, and fine sediment that hand-cleaning often misses.",
      "No mess left behind — all debris is captured in our collection system.",
      "Works on all gutter types including box gutters, valley gutters, and standard profiles.",
      "Ideal for multi-storey homes where traditional methods are difficult or unsafe.",
    ],
    benefits: [
      "No debris dropped on your garden, paths, or lawn",
      "More thorough than hand cleaning — removes fine sediment too",
      "Safer for our team and your property",
      "Faster completion times mean less disruption",
      "Environmentally friendly — all waste is disposed of responsibly",
    ],
    image: vacuumImg,
  },
  "gutter-guard-installation": {
    title: "Gutter Guard Installation",
    subtitle: "Stop the Blockages Before They Start",
    description:
      "Tired of cleaning your gutters every few months? Gutter guards are a long-term solution that dramatically reduces the amount of leaves and debris entering your gutters. We supply and install high-quality gutter guard mesh that fits securely over your existing gutters. It lets water in and keeps leaves, twigs, and pests out.",
    details: [
      "We use premium aluminium mesh gutter guard that won't rust or degrade over time.",
      "Custom-fitted to your existing gutter profile for a secure, clean finish.",
      "Installation is done with care — no damage to your roof tiles or gutters.",
      "We can install guards on standard gutters, box gutters, and valley gutters.",
      "Gutter guards still require occasional maintenance, but far less frequently than unprotected gutters.",
    ],
    benefits: [
      "Dramatically reduces gutter cleaning frequency",
      "Prevents birds, rodents, and insects from nesting in gutters",
      "Reduces bushfire risk by keeping dry leaf litter out",
      "Improves water flow and reduces overflow risk",
      "Adds long-term value to your property",
    ],
    image: gutterGuardImg,
  },
  "minor-roof-repairs": {
    title: "Minor Roof Repairs",
    subtitle: "Small Fixes That Prevent Big Problems",
    description:
      "While we're up on your roof cleaning gutters, we often spot small issues — cracked tiles, lifted flashing, or minor leaks. Rather than calling out a separate tradesperson, we can handle these minor roof repairs on the spot. Fixing small problems early prevents them from becoming expensive headaches down the track.",
    details: [
      "We replace cracked, broken, or slipped roof tiles during our visit.",
      "Re-bedding and re-pointing of ridge caps to prevent leaks.",
      "Resealing around flashings, vents, and skylights.",
      "Silicone sealing of minor cracks and gaps.",
      "We'll always let you know if we spot something that needs a specialist roofer.",
    ],
    benefits: [
      "Catch and fix small issues before they become major repairs",
      "Save money by combining gutter cleaning with roof maintenance",
      "No need to organise a separate tradesperson",
      "Extends the life of your roof",
      "Prevents water ingress and interior damage",
    ],
    image: roofRepairsImg,
  },
  "solar-panel-cleaning": {
    title: "Solar Panel Cleaning",
    subtitle: "Maximise Your Energy Output",
    description:
      "Dirty solar panels can lose up to 25% of their energy output. Dust, bird droppings, pollen, and grime build up over time and block sunlight from reaching the cells. Our professional solar panel cleaning service restores your panels to peak performance using purified water and soft cleaning tools that won't scratch or damage the surface.",
    details: [
      "We use purified, deionised water to avoid mineral spots and streaking.",
      "Soft brush and squeegee cleaning — no harsh chemicals or abrasive tools.",
      "Safe access methods for roof-mounted panels on any pitch.",
      "We clean the frames and surrounding areas to prevent runoff staining.",
      "Recommended every 6–12 months for optimal panel efficiency.",
    ],
    benefits: [
      "Restores up to 25% lost energy production",
      "Protects your solar investment from long-term grime damage",
      "No chemicals — just pure water and gentle cleaning",
      "Can be combined with gutter cleaning for a complete roof service",
      "Helps maintain manufacturer warranty requirements",
    ],
    image: solarImg,
  },
  "downpipe-cleaning": {
    title: "Downpipe Cleaning",
    subtitle: "Keep the Water Flowing Where It Should",
    description:
      "Clean gutters are only half the job — if your downpipes are blocked, water has nowhere to go. Overflowing gutters caused by blocked downpipes can lead to foundation damage, damp walls, and eroded landscaping. We clear all downpipe blockages as part of our gutter cleaning service, ensuring water drains away from your property properly.",
    details: [
      "We check and clear all downpipes during every gutter clean.",
      "Stubborn blockages are cleared using specialised rodding and flushing tools.",
      "We inspect downpipe joins and elbows where debris commonly builds up.",
      "Downpipe outlets are checked to ensure they connect properly to stormwater drains.",
      "We can install leaf diverters at the top of downpipes to prevent future blockages.",
    ],
    benefits: [
      "Prevents gutter overflow and water damage to your home",
      "Protects foundations from water pooling near walls",
      "Reduces erosion around garden beds and paths",
      "Ensures your stormwater system functions correctly",
      "Often included as part of our full gutter cleaning service",
    ],
    image: downpipeImg,
  },
};

export default function ServicePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const service = services[slug];

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-4xl font-heading font-black text-secondary uppercase mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-8">The service you're looking for doesn't exist.</p>
          <Link href="/" className="text-primary hover:underline font-bold">
            Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-secondary/70" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-16 md:py-24">
          <Link href="/" className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-heading font-black text-white uppercase leading-tight mb-4">
            {service.title}
          </h1>
          <p className="text-xl md:text-2xl text-primary font-heading font-bold uppercase">
            {service.subtitle}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Description Column */}
            <div className="lg:col-span-2">
              <p className="text-lg text-foreground leading-relaxed mb-10">
                {service.description}
              </p>

              <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary uppercase mb-6">
                What We Do
              </h2>
              <ul className="space-y-4 mb-12">
                {service.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground">{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl overflow-hidden shadow-lg mb-12">
                <img src={service.image} alt={service.title} className="w-full h-64 md:h-96 object-cover" />
              </div>

              <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary uppercase mb-6">
                Benefits
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3 bg-muted p-4 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm font-medium text-secondary">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="bg-secondary text-white rounded-xl p-6">
                  <h3 className="text-xl font-heading font-bold uppercase mb-4">Need This Service?</h3>
                  <p className="text-gray-300 text-sm mb-6">
                    Get in touch for a free, no-obligation quote. We respond quickly and offer flexible scheduling across the Yarra Valley.
                  </p>
                  <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-lg uppercase">
                    <a href="#contact">
                      Get Free Quote
                    </a>
                  </Button>
                  <div className="mt-4">
                    <Button asChild variant="outline" size="lg" className="w-full border-white/20 text-white hover:bg-white/10 hover:text-white font-heading text-lg uppercase">
                      <a href="tel:0491167007">
                        <Phone className="mr-2 h-5 w-5" />
                        Call Now
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-6">
                  <h3 className="text-lg font-heading font-bold uppercase text-secondary mb-4">All Services</h3>
                  <ul className="space-y-2">
                    {Object.entries(services).map(([key, s]) => (
                      <li key={key}>
                        <Link
                          href={`/services/${key}`}
                          className={`block text-sm font-medium p-2 rounded transition-colors ${key === slug ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-secondary hover:bg-white"}`}
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
}
