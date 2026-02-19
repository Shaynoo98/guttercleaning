import { MapPin } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ServiceAreas() {
  const suburbs = [
    "Badger Creek", "Belgrave", "Belgrave Heights", "Belgrave South", "Big Pats Creek",
    "Cambarville", "Chirnside Park", "Chum Creek", "Coldstream", "Dixons Creek",
    "Don Valley", "Emerald", "Fernshaw", "Ferny Creek", "Gembrook", "Gruyere",
    "Healesville", "Hoddles Creek", "Kallista", "Kalorama", "Kilsyth",
    "Launching Place", "Lilydale", "Macclesfield", "Menzies Creek", "Millgrove",
    "Monbulk", "Montrose", "Mooroolbark", "Mount Dandenong", "Mount Evelyn",
    "Narre Warren East", "Olinda", "Powelltown", "Reefton", "Sassafras",
    "Seville", "Seville East", "Sherbrooke", "Silvan", "Steels Creek",
    "Tarrawarra", "Tecoma", "Three Bridges", "Toolangi", "Toorongo",
    "Tremont", "Upper Ferntree Gully", "Upwey", "Wandin East", "Wandin North",
    "Warburton", "Warburton East", "Wesburn", "Woori Yallock", "Yarra Glen",
    "Yarra Junction", "Yellingbo", "Yering"
  ];

  return (
    <section id="areas" className="py-24 bg-secondary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 transform translate-x-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">Where We Work</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-white uppercase mb-6">
              Servicing the Entire <br/><span className="text-primary">Yarra Valley</span> Region
            </h3>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              We are proud locals providing top-tier gutter cleaning services to our community. No matter where you are in the Yarra Valley, our team is ready to help protect your home.
            </p>
            
            <div className="p-6 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-heading font-bold uppercase mb-2">Local Experts</h4>
                  <p className="text-gray-400">
                    Being local means we understand the specific environmental challenges of the area - from heavy leaf fall to storm seasons.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-white text-secondary rounded-xl p-6 shadow-2xl">
              <h4 className="text-xl font-heading font-bold uppercase mb-4 flex items-center">
                <MapPin className="w-5 h-5 text-primary mr-2" />
                Suburbs We Cover
              </h4>
              <ScrollArea className="h-[400px] w-full pr-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {suburbs.map((suburb) => (
                    <div key={suburb} className="flex items-center text-sm font-medium p-2 rounded hover:bg-muted transition-colors">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {suburb}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
