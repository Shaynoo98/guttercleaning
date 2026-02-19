import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { Instagram, ExternalLink } from "lucide-react";
import heroGutter from "@/assets/images/hero-gutter.jpg";
import beforeImage from "@assets/before-6_1771470862669.jpeg";
import afterImage from "@assets/after-6_1771470862669.jpeg";
import beforeImage2 from "@assets/before_-_7_1771471012244.jpeg";
import afterImage2 from "@assets/after-7_1771471012244.jpeg";

interface GalleryItem {
  before: string;
  after: string;
  title: string;
  description: string;
  location: string;
}

const galleryItems: GalleryItem[] = [
  {
    before: beforeImage,
    after: afterImage,
    title: "Residential Gutter Clean – Colorbond Roof",
    description: "This valley gutter was completely packed with dried leaves and debris, blocking water flow and risking overflow into the building. Our vacuum system cleared every last bit, restoring full drainage.",
    location: "Yarra Valley, VIC",
  },
  {
    before: beforeImage2,
    after: afterImage2,
    title: "Eaves Gutter Clean – Leaf Build-Up Removal",
    description: "Heavy leaf fall from surrounding trees had filled this eaves gutter end to end. We vacuumed out all the compacted debris and checked the downpipe connection, leaving the gutter clear and draining freely.",
    location: "Yarra Valley, VIC",
  },
];

function BeforeAfterSlider({ item }: { item: GalleryItem }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percent);
  };

  return (
    <div
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden cursor-col-resize select-none shadow-xl"
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={(e) => {
        if (isDragging) {
          handleMove(e.clientX, e.currentTarget.getBoundingClientRect());
        }
      }}
      onTouchMove={(e) => {
        handleMove(e.touches[0].clientX, e.currentTarget.getBoundingClientRect());
      }}
      onClick={(e) => {
        handleMove(e.clientX, e.currentTarget.getBoundingClientRect());
      }}
      data-testid="before-after-slider"
    >
      <img src={item.after} alt="After cleaning" className="absolute inset-0 w-full h-full object-cover" />

      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
        <img src={item.before} alt="Before cleaning" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      <div
        className="absolute top-0 bottom-0 z-10"
        style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
      >
        <div className="w-1 h-full bg-white shadow-lg" />
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M6 10L2 10M2 10L5 7M2 10L5 13" stroke="#1a2744" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 10L18 10M18 10L15 7M18 10L15 13" stroke="#1a2744" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-heading font-bold uppercase px-3 py-1 rounded-full z-20">
        Before
      </div>
      <div className="absolute top-4 right-4 bg-green-600 text-white text-xs font-heading font-bold uppercase px-3 py-1 rounded-full z-20">
        After
      </div>
    </div>
  );
}

function InstagramEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) return;
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => {
      if ((window as any).instgrm) {
        (window as any).instgrm.Embeds.process();
      }
    };
    document.body.appendChild(script);
    setLoaded(true);

    return () => {
      document.body.removeChild(script);
    };
  }, [loaded]);

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <blockquote
        className="instagram-media"
        data-instgrm-permalink="https://www.instagram.com/intouchgutters/"
        data-instgrm-version="14"
        style={{ background: "#FFF", border: 0, borderRadius: "12px", margin: "0 auto", maxWidth: "540px", width: "100%", padding: 0 }}
      />
      <div className="bg-white rounded-xl border border-muted p-8 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 rounded-full flex items-center justify-center mb-6">
          <Instagram className="w-10 h-10 text-white" />
        </div>
        <h4 className="text-2xl font-heading font-bold text-secondary uppercase mb-3">@intouchgutters</h4>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          Check out our latest gutter cleaning jobs, tips for homeowners, and before & after transformations on Instagram.
        </p>
        <Button asChild variant="outline" size="lg" className="font-heading uppercase">
          <a href="https://www.instagram.com/intouchgutters/" target="_blank" rel="noopener noreferrer">
            View Profile
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  );
}

export default function Gallery() {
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
            Our Work
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            See the difference our professional vacuum gutter cleaning makes. Drag the slider to compare before and after.
          </p>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-16">
            {galleryItems.map((item, i) => (
              <div key={i} className="space-y-6">
                <BeforeAfterSlider item={item} />
                <div className="text-center max-w-2xl mx-auto">
                  <h3 className="text-2xl font-heading font-bold text-secondary uppercase mb-2">{item.title}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{item.location}</p>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Instagram className="w-8 h-8 text-primary" />
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Follow Us</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-secondary uppercase mb-6">
              @intouchgutters
            </h3>
            <p className="text-muted-foreground text-lg mb-8">
              Follow us on Instagram for more before & after photos, tips, and updates from our latest jobs around the Yarra Valley.
            </p>
            <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:from-purple-700 hover:via-pink-600 hover:to-orange-500 text-white font-heading text-lg uppercase tracking-wide">
              <a href="https://www.instagram.com/intouchgutters/" target="_blank" rel="noopener noreferrer">
                <Instagram className="mr-2 h-5 w-5" />
                Follow on Instagram
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="max-w-4xl mx-auto mt-12">
            <InstagramEmbed />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-heading font-black text-white uppercase mb-4">
            Want Results Like These?
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Get in touch for a free, no-obligation quote. We'll have your gutters looking brand new.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-lg uppercase">
            <a href="#contact">Get Free Quote</a>
          </Button>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
}
