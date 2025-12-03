"use client";
import HeroSection from "@/components/ui/HeroSection";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { InteractiveApproachCards } from "@/components/ui/interactive-approach-cards";
import { ProductShowcase } from "@/components/ui/product-showcase";
import WorldMap from "@/components/ui/world-map";
import { WhySiriemBento } from "@/components/WhySiriemBento"; 
import { motion } from "framer-motion";
import { Zap, Layers, Clock, Wrench, ArrowUpRight } from "lucide-react";
import { Footer7 } from "@/components/ui/footer-7"; 
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";

const Index = () => {
  const approachItems = [
    {
      id: "01",
      title: "Future-Proof Architecture",
      description: "Standards-first design ensures compatibility with OCPP, ISO 15118, and future charging protocols.  Our modular approach allows seamless integration with emerging technologies.",
      steps: [
        "OCPP 1.6 & 2.0. 1 compliant",
        "ISO 15118 Plug & Charge ready",
        "Over-the-air firmware updates",
        "Future protocol compatibility",
      ],
      imageUrl: "/images/approachcard1.png",
      icon: <Zap className="w-6 h-6" strokeWidth={2.5} />,
      highlightText: "Leading the charge in next-gen EV infrastructure",
      highlightSubtext: "Learn More",
    },
    {
      id: "02",
      title: "Scalable Solutions",
      description: "Modular hardware and software architecture allows seamless upgrades without replacing entire systems. Scale from pilot to enterprise with confidence.",
      steps: [
        "Hot-swap power modules",
        "Modular CMS architecture",
        "Horizontal scaling support",
        "Zero-downtime upgrades",
      ],
      imageUrl: "/images/approachcard2.png",
      icon: <Layers className="w-6 h-6" strokeWidth={2.5} />,
      highlightText: "Built to grow with your fleet operations",
      highlightSubtext: "Explore",
    },
    {
      id: "03",
      title: "24/7 Reliability",
      description: "SLA-driven support with real-time telemetry and remote diagnostics ensures maximum uptime.  Our NOC team monitors your infrastructure around the clock.",
      steps: [
        "99.5% uptime SLA",
        "Real-time diagnostics",
        "Predictive maintenance",
        "24/7 NOC monitoring",
      ],
      imageUrl: "/images/approachcard3.png",
      icon: <Clock className="w-6 h-6" strokeWidth={2.5} />,
      highlightText: "Always-on support for mission-critical charging",
      highlightSubtext: "View SLA",
    },
    {
      id: "04",
      title: "Hassle-Free Implementation",
      description: "End-to-end deployment from site assessment to managed operations. Our turnkey approach removes complexity from your charging rollout.",
      steps: [
        "Site assessment & design",
        "Turnkey installation",
        "System integration",
        "Managed operations",
      ],
      imageUrl: "/images/approachcard4.png",
      icon: <Wrench className="w-6 h-6" strokeWidth={2.5} />,
      highlightText: "From planning to operation in weeks, not months",
      highlightSubtext: "Get Started",
    },
  ];

  const productShowcaseData = {
    heroTitle: "EXPLORE OUR LINE-UP",
    heroSubtitle: "up to 50% off on top brands",
    heroDescription: "Complete charging solutions backed by intelligent software.  From residential AC chargers to enterprise DC fast charging and cloud-native management systems.",
    heroImageUrl: "/images/placeholder1.png",
    products: [
      {
        title: "AC CHARGERS",
        description: "Smart home and workplace charging.  3. 7kW-22kW power range.",
        imageUrl: "/images/placeholder2.png",
        link: "/page/ac-chargers",
      },
      {
        title: "DC CHARGERS",
        description: "High-power fast charging for fleets. 50kW-350kW modular platforms.",
        imageUrl: "/images/placeholder3.png",
        link: "/page/dc-chargers",
      },
      {
        title: "CMS SOFTWARE",
        description: "Cloud-native platform to monitor and optimize your network.",
        imageUrl: "/images/placeholder4.png",
        link: "/page/charging-management-system",
      },
    ],
  };

  const clientTestimonials = [
    {
      quote: "SIRIEM's charging infrastructure has been a game-changer for our municipal fleet operations.",
      name: "Jennifer Martinez",
      title: "Fleet Director, Metro Transit Authority",
    },
    {
      quote: "The reliability and 24/7 support give us confidence in our EV transition strategy.",
      name: "David Chen",
      title: "VP Operations, National Logistics Corp",
    },
    {
      quote: "Seamless integration with our existing systems made the rollout incredibly smooth.",
      name: "Sarah Williams",
      title: "Sustainability Manager, Tech Campus",
    },
  ];

  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "AC Chargers", href: "/page/ac-chargers" },
        { name: "DC Fast Charging", href: "/page/dc-chargers" },
        { name: "CMS Software", href: "/page/charging-management-system" },
        { name: "Onboard Charging", href: "/page/onboard-chargers" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { name: "Fleets", href: "/verticals/fleets" },
        { name: "Workplace", href: "/verticals/workplace" },
        { name: "Residential", href: "/verticals/residential" },
        { name: "Retail & Hospitality", href: "/verticals/retail-hospitality" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/page/about-us" },
        { name: "Our Approach", href: "/our-approach" },
        { name: "Team", href: "/page/team" },
        { name: "Contact", href: "/contact-us" },
      ],
    },
  ];

  const footerSocials = [
    { icon: <Linkedin className="size-5" />, href: "#", label: "LinkedIn" },
    { icon: <Twitter className="size-5" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="size-5" />, href: "#", label: "Instagram" },
    { icon: <Facebook className="size-5" />, href: "#", label: "Facebook" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Our Approach Section */}
      <InteractiveApproachCards items={approachItems} />

      {/* Product Showcase */}
      <ProductShowcase {...productShowcaseData} />

      {/* Why SIRIEM Section - REDUCED SPACING */}
      <section className="py-16 md:py-20 bg-white relative z-20 overflow-hidden">
        <div className="w-full px-6 md:px-12 lg:px-16">
          <WhySiriemBento />
        </div>
      </section>

      {/* World Map Section - 15 LOCATIONS */}
      <section className="py-24 bg-[#022c22] border-t border-[#00FF66]/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <div className="h-1 w-20 mx-auto mb-8 bg-[#00FF66] rounded-full" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Remote{" "}
            <span className="text-neutral-400">
              {"Connectivity". split("").map((char, idx) => (
                <motion. span
                  key={idx}
                  className="inline-block"
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.04 }}
                  viewport={{ once: true }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto mb-16 leading-relaxed">
            Cloud-based infrastructure enables remote diagnostics, firmware updates, and
            centralized management across all your charging sites worldwide.
          </p>
          
          <WorldMap 
            dotColor="#ffffff30"
            dots={[
              // North America
              { start: { lat: 40.7128, lng: -74.006, label: "New York" }, end: { lat: 34.0522, lng: -118.2437, label: "Los Angeles" } },
              { start: { lat: 34.0522, lng: -118.2437, label: "Los Angeles" }, end: { lat: 43.6532, lng: -79.3832, label: "Toronto" } },
              
              // Europe
              { start: { lat: 43.6532, lng: -79.3832, label: "Toronto" }, end: { lat: 51.5074, lng: -0.1278, label: "London" } },
              { start: { lat: 51.5074, lng: -0.1278, label: "London" }, end: { lat: 48.8566, lng: 2.3522, label: "Paris" } },
              { start: { lat: 48.8566, lng: 2.3522, label: "Paris" }, end: { lat: 52.5200, lng: 13.4050, label: "Berlin" } },
              { start: { lat: 52.5200, lng: 13.4050, label: "Berlin" }, end: { lat: 59.3293, lng: 18.0686, label: "Stockholm" } },
              
              // Middle East & Asia
              { start: { lat: 59.3293, lng: 18.0686, label: "Stockholm" }, end: { lat: 25.2048, lng: 55.2708, label: "Dubai" } },
              { start: { lat: 25.2048, lng: 55.2708, label: "Dubai" }, end: { lat: 28.6139, lng: 77.209, label: "New Delhi" } },
              { start: { lat: 28.6139, lng: 77.209, label: "New Delhi" }, end: { lat: 1.3521, lng: 103.8198, label: "Singapore" } },
              { start: { lat: 1.3521, lng: 103.8198, label: "Singapore" }, end: { lat: 31.2304, lng: 121.4737, label: "Shanghai" } },
              { start: { lat: 31.2304, lng: 121.4737, label: "Shanghai" }, end: { lat: 35.6762, lng: 139.6503, label: "Tokyo" } },
              
              // Asia-Pacific
              { start: { lat: 35.6762, lng: 139.6503, label: "Tokyo" }, end: { lat: 37.5665, lng: 126.9780, label: "Seoul" } },
              { start: { lat: 37.5665, lng: 126.9780, label: "Seoul" }, end: { lat: -33.8688, lng: 151.2093, label: "Sydney" } },
              { start: { lat: -33.8688, lng: 151.2093, label: "Sydney" }, end: { lat: -37.8136, lng: 144.9631, label: "Melbourne" } },
              
              // Back to Americas
              { start: { lat: -37.8136, lng: 144.9631, label: "Melbourne" }, end: { lat: -23.5505, lng: -46.6333, label: "São Paulo" } },
              { start: { lat: -23.5505, lng: -46.6333, label: "São Paulo" }, end: { lat: 40.7128, lng: -74.006, label: "New York" } },
            ]}
            lineColor="#00FF66"
          />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-16">
            <div className="h-1 w-20 mx-auto mb-8 bg-[#00FF66] rounded-full" />
            <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight">
              Trusted by Industry Leaders
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              From municipal transit to commercial fleets and workplace programs —
              organizations worldwide rely on SIRIEM for their charging infrastructure.
            </p>
          </div>

          <InfiniteMovingCards items={clientTestimonials} direction="left" speed="slow" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black border-t border-[#00FF66]/20">
  <div className="max-w-4xl mx-auto text-center px-6">
    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
      Ready to Electrify Your Fleet?
    </h2>
    <p className="text-xl text-neutral-300 mb-10 leading-relaxed">
      Let's discuss how SIRIEM can accelerate your EV charging deployment.  
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href="/contact-us"
        className="px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-300 hover:-translate-y-1 inline-flex items-center justify-center gap-2"
      >
        Schedule Consultation
        <ArrowUpRight className="w-5 h-5" />
      </a>
      <a
        href="/our-offerings"
        className="px-8 py-4 bg-transparent text-white font-bold rounded-full hover:bg-[#00FF66] hover:text-black hover:shadow-xl hover:scale-105 transition-all duration-300 hover:-translate-y-1 border-2 border-white"
      >
        Explore Solutions
      </a>
    </div>
  </div>
</section>

      {/* Footer */}
      <Footer7 
        logo={{
          url: "/",
          src: "/images/logo-1.png",
          alt: "SIRIEM Logo",
          title: "",
        }}
        description="Enterprise EV charging for fleets, operators, and OEMs. Building the future of sustainable mobility."
        sections={footerSections}
        socialLinks={footerSocials}
        copyright={`© ${new Date().getFullYear()} SIRIEM — All rights reserved. `}
        legalLinks={[
          { name: "Privacy Policy", href: "#" },
          { name: "Terms & Conditions", href: "#" },
        ]}
      />
    </main>
  );
};

export default Index;