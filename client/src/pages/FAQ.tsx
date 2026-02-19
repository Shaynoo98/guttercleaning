import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import heroGutter from "@/assets/images/hero-gutter.jpg";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSection {
  title: string;
  items: FAQItem[];
}

const faqSections: FAQSection[] = [
  {
    title: "General Questions",
    items: [
      {
        question: "How often should I get my gutters cleaned?",
        answer: "We recommend having your gutters cleaned at least once or twice a year, depending on the amount of tree cover around your property. Homes surrounded by heavy foliage — especially eucalyptus, oak, or pine trees — may need cleaning every 3 to 6 months. Regular cleaning prevents blockages, water damage, and pest infestations.",
      },
      {
        question: "What makes vacuum gutter cleaning better than traditional methods?",
        answer: "Vacuum gutter cleaning uses powerful industrial vacuums to suck all debris directly out of the gutter without dropping anything on your roof, garden, or paths. Traditional methods involve scooping debris by hand and dropping it below, creating a mess that needs further clean-up. Our vacuum method is faster, cleaner, more thorough, and safer for both our team and your property.",
      },
      {
        question: "Do you provide free quotes?",
        answer: "Yes, we provide free, no-obligation quotes. Simply fill out our contact form or give us a call, and we'll get back to you with an estimate based on your property's size, roof type, and gutter condition. In some cases we may need to visit the property for an accurate assessment.",
      },
      {
        question: "Are you insured and licensed?",
        answer: "Absolutely. We carry full public liability insurance and workers compensation coverage, so you're protected in the unlikely event that anything goes wrong. We're happy to provide a copy of our certificate of currency on request.",
      },
      {
        question: "What areas do you service?",
        answer: "We service the entire Yarra Valley region and surrounding areas, including Healesville, Yarra Glen, Lilydale, Mount Evelyn, Wandin, Seville, Coldstream, Chirnside Park, Mooroolbark, and more. If you're unsure whether we cover your area, just get in touch and we'll let you know.",
      },
      {
        question: "How long does a typical gutter cleaning take?",
        answer: "Most standard residential gutter cleans take between 1 to 2 hours, depending on the size of the property, the amount of debris, and accessibility. Larger or multi-storey homes may take a little longer. We always aim to be as efficient as possible while ensuring a thorough result.",
      },
      {
        question: "What happens if you find damage during the cleaning?",
        answer: "If we spot any issues during the clean — such as cracked tiles, loose flashing, rust, or sagging gutters — we'll let you know straight away. For minor repairs, we can often fix them on the spot. For anything more serious, we'll provide a recommendation and, if needed, refer you to a specialist.",
      },
      {
        question: "Do you offer any guarantees on your work?",
        answer: "Yes, we stand behind the quality of our work. If you're not satisfied with the result, get in touch within 7 days and we'll come back to rectify any issues at no additional cost. Your satisfaction is our top priority.",
      },
    ],
  },
  {
    title: "Vacuum Gutter Cleaning FAQs",
    items: [
      {
        question: "What equipment do you use for vacuum gutter cleaning?",
        answer: "We use professional-grade, high-powered industrial vacuum systems with long-reach hoses designed specifically for gutter cleaning. This allows us to safely and efficiently remove all types of debris — wet leaves, dried silt, moss, and fine sediment — without needing to walk on your roof in many cases.",
      },
      {
        question: "Is vacuum gutter cleaning suitable for all types of gutters?",
        answer: "Yes, our vacuum system works on all gutter profiles, including standard gutters, box gutters, valley gutters, and concealed gutters. We adjust our approach depending on the gutter type and roof layout to ensure a thorough clean every time.",
      },
      {
        question: "Will vacuum cleaning damage my roof or gutters?",
        answer: "No. Our vacuum equipment is designed to be gentle on your gutters and roofing materials. We take great care to avoid any contact that could scratch, dent, or dislodge components. The vacuum method is actually safer than traditional hand-cleaning, which can put pressure on gutter brackets and edges.",
      },
    ],
  },
  {
    title: "Gutter Guard Installation FAQs",
    items: [
      {
        question: "What types of gutter guards do you install?",
        answer: "We install high-quality aluminium mesh gutter guards that are durable, rust-resistant, and designed to last. We custom-fit the mesh to your existing gutter profile for a clean, secure finish that keeps out leaves, twigs, birds, and pests while allowing water to flow freely.",
      },
      {
        question: "How long do gutter guards last?",
        answer: "Quality aluminium mesh gutter guards typically last 15 to 20 years or more with proper care. They're resistant to rust, UV degradation, and weather damage. We use premium materials that are built to withstand Australian conditions.",
      },
      {
        question: "Do gutter guards eliminate the need for cleaning?",
        answer: "Gutter guards dramatically reduce the amount of debris that enters your gutters, which means far less frequent cleaning. However, some fine sediment, pollen, or small particles may still accumulate over time. We recommend a maintenance check every 1 to 2 years to ensure everything is flowing properly.",
      },
    ],
  },
  {
    title: "Gutter Repair Services FAQs",
    items: [
      {
        question: "Can you fix leaking gutters?",
        answer: "Yes, we can repair most common gutter leaks on the spot. This includes resealing joins, patching small holes, and replacing damaged sections. If the damage is extensive and requires a full gutter replacement, we'll advise you accordingly and provide a quote.",
      },
      {
        question: "Do you replace damaged downpipes?",
        answer: "Yes, we can replace damaged or corroded downpipe sections as part of our service. We carry common sizes and fittings and can usually complete the replacement during the same visit as your gutter clean.",
      },
      {
        question: "What causes gutters to sag?",
        answer: "Gutters sag when the brackets or hangers that hold them in place become loose, corroded, or overloaded with debris and standing water. Over time, the weight pulls the gutter away from the fascia board. We can re-secure or replace brackets to restore proper alignment and drainage.",
      },
    ],
  },
  {
    title: "Minor Roof Repairs FAQs",
    items: [
      {
        question: "What kind of minor roof repairs do you handle?",
        answer: "We handle small repairs that we commonly find while cleaning gutters — replacing cracked or slipped tiles, re-bedding and re-pointing ridge caps, resealing flashings around vents and skylights, and applying silicone to minor cracks and gaps. For major structural repairs, we'll refer you to a specialist roofer.",
      },
      {
        question: "Do you work on all roof types?",
        answer: "We work on tile roofs, Colorbond metal roofs, corrugated iron, and most other common residential roofing materials. If you have an unusual or heritage roof type, just let us know and we'll advise whether we can help.",
      },
    ],
  },
  {
    title: "Solar Panel Cleaning FAQs",
    items: [
      {
        question: "Why should I clean my solar panels?",
        answer: "Dirty solar panels can lose up to 25% of their energy output. Dust, bird droppings, pollen, and grime build up on the surface over time and block sunlight from reaching the cells. Regular cleaning ensures your panels operate at peak efficiency, saving you money on your energy bills and protecting your investment.",
      },
      {
        question: "What method do you use for solar panel cleaning?",
        answer: "We use purified, deionised water and soft brush tools to gently clean your solar panels without scratching or damaging the surface. We don't use any harsh chemicals or abrasive materials. This method leaves your panels streak-free and performing at their best.",
      },
    ],
  },
  {
    title: "Downpipe Cleaning FAQs",
    items: [
      {
        question: "How do you clear blocked downpipes?",
        answer: "We use a combination of rodding tools and high-pressure water flushing to clear blockages in downpipes. We inspect the downpipe joins and elbows where debris commonly builds up, and ensure the outlet connects properly to your stormwater drain. Stubborn blockages are no match for our specialist equipment.",
      },
      {
        question: "Is downpipe cleaning included with gutter cleaning?",
        answer: "Yes, downpipe clearing is included as standard with every gutter cleaning service. We check and flush all downpipes to make sure water can flow freely from the gutter through to the stormwater drain. There's no extra charge for this.",
      },
    ],
  },
];

function FAQAccordion({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-border rounded-lg overflow-hidden" data-testid={`faq-item`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-muted/50 transition-colors"
      >
        <span className="font-heading font-bold text-secondary text-lg pr-4">{item.question}</span>
        <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}>
        <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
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
            Frequently Asked Questions
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Get answers to common questions about our professional gutter cleaning services.
          </p>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-12">
            {faqSections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary uppercase mb-6 pb-3 border-b-2 border-primary">
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.items.map((item, j) => (
                    <FAQAccordion key={j} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-heading font-black text-white uppercase mb-4">
            Still Have Questions?
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Can't find the answer you're looking for? Get in touch and we'll be happy to help.
          </p>
          <a href="#contact" className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-lg uppercase px-8 py-3 rounded-md transition-colors">
            Contact Us
          </a>
        </div>
      </section>

      <Contact />
      <Footer />
    </div>
  );
}
