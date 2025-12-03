"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Footer7 } from '@/components/ui/footer-7';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const AboutUs = () => {
  // Hero stats - NO ICONS, just animated numbers
  const stats = [
    { label: "Years of Combined Experience", value: "150+" },
    { label: "Countries We Serve", value: "20+" },
    { label: "Patents & IP Filed", value: "4+" },
  ];

  // CEO - Special highlighting
  const ceo = {
    name: "Arun Moorthy",
    role: "Chief Executive Officer",
    image: "/images/ceo.jpg",
    bio: "Arun comes with 25 years of experience spanning multiple sectors and geographies. His career spans sales, strategy, and scaling hi-technology businesses across new applications, sectors, and geographies.",
    longBio: "As Regional Director for India and Africa at Aceleron Energy UK, he conceptualized and executed the monetization strategy for a sustainable lithium battery assembly process - including an IP asset acquisition with a tier-1 auto-component player in India and the establishment of an assembly unit in Kenya. At Red Lion Controls (formerly part of Spectris Technologies, a GBP 2 billion control and communication conglomerate), he scaled a sub-$1M business into a growing and profitable operation across India and the Middle East.",
    education: "Electronics & Instrumentation from NIT Rourkela | MBA from Mumbai University",
    linkedin: "#",
  };

  // Leadership Team - NOW INCLUDES PRAKASH & SANJAY (4 total)
  const leadership = [
    {
      name: "Satish Shenoy",
      role: "Managing Director",
      image: "/images/satish.png",
      bio: "With over three decades in consulting and financial services, Satish founded SIRI Electromotive to realize his dream of contributing to a greener planet through meaningful participation in the setting up of EV Charging infrastructure.",
      education: "NIT Surathkal | PGDM from IIM Ahmedabad",
      linkedin: "#",
    },
    {
      name: "Sanath Kumar",
      role: "Executive Director & CTO",
      image: "/images/sanath.jpg",
      bio: "Sanath brings over twenty years of hands-on expertise across multiple domains including Research, Product Design & Development, Engineering, Simulation, Testing, Certification, Manufacturing, and Intellectual Property creation.",
      education: "B.E. in Electronics from VTU | PG Diploma in Embedded Systems",
      linkedin: "#",
    },
    {
      name: "Prakash Shenoy",
      role: "Non-Executive Director",
      image: "/images/prakash.jpg",
      bio: "Prakash brings over 36 years of leadership experience in building and scaling offshore R&D and software development centers.  At Robert Bosch GmbH, he founded and grew multi-location engineering teams in India and Mexico.",
      education: "Engineering from NITK Suratkal",
      linkedin: "#",
    },
    {
      name: "Sanjay Bhat",
      role: "Director - Commercial",
      image: "/images/sanjay.jpg",
      bio: "Sanjay brings over 30 years of varied local and international experience.  From Process Control Automation at Siemens India to owning and managing a business in Indonesia, spanning technology to sales and business development.",
      education: "B.E.  Electrical from NIT-K | M.S. E. E. from Michigan Tech",
      linkedin: "#",
    },
  ];

  // Advisory Board - NOW 6 MEMBERS (includes Rakesh)
  const advisors = [
    {
      name: "Rakesh Srivastava",
      role: "Strategic Advisor",
      image: "/images/rakesh.jpg",
      bio: "Rakesh is a seasoned executive with a 36-year career across automotive industries, excelling in growth, transformation, and turnaround strategies. Led Nissan India turnaround and drove Hyundai Motors growth with multiple successful product launches.",
      education: "PGDM from IIM Ahmedabad | B. Sc. in Statistics",
      linkedin: "#",
    },
    {
      name: "Raghu Kumar",
      role: "Technical Advisor",
      image: "/images/raghu.png",
      bio: "Principal Engineer at DEKRA Certification Inc., leading the Vehicle Innovation Grid Lab (ViGIL).  Deep understanding of interoperability standards through work with CharIN and OCA, shaping global EV charging standards.",
      education: "Executive Master's in Engineering Management | Master's in Machine Design from VTU",
      linkedin: "#",
    },
    {
      name: "Eknath Pai Kasturi",
      role: "Business Advisor",
      image: "/images/eknath.png",
      bio: "Spearheads Access Matrix Technologies, a leader in developing innovative SaaS solutions for the automotive industry, including solutions specifically designed for electric vehicles.  Deep industry knowledge in automotive and finance sectors.",
      education: "Chemical Engineering from NIT-K",
      linkedin: "#",
    },
    {
      name: "Vijay Ramchandran",
      role: "Marketing Advisor",
      image: "/images/vijay.jpg",
      bio: "Over three decades of experience in marketing, branding, and digital innovation. Led impactful marketing initiatives at IDFC Bank and CITIBANK, driving successful digital transformations and significantly increasing brand awareness.",
      education: "PGDM from IIM Ahmedabad | B.Tech from IIT Madras",
      linkedin: "#",
    },
    {
      name: "Ganesh Sonawane",
      role: "Innovation Advisor",
      image: "/images/ganesh.jpg",
      bio: "Founder of Frido at Arcatron Mobility, pioneer in assisted living products in India. Worked in R&D at Bajaj Auto Ltd.  Passionate about purpose-driven innovation with social impact, winning the Aavishkar contest in 2011.",
      education: "Engineering from NIT Calicut",
      linkedin: "#",
    },
    {
      name: "Anwar Master",
      role: "Industry Advisor",
      image: "/images/anwar.png",
      bio: "Highly experienced executive with proven expertise in promoting clean energy storage systems for automation and electric vehicles. Strong background in Automotive OEM industry and automated systems with focus on battery storage.",
      education: "PGDM in Sales & Marketing | M. Sc. in Physics with Applied Electronics",
      linkedin: "#",
    },
  ];

  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "AC Chargers", href: "/page/ac-chargers" },
        { name: "DC Fast Charging", href: "/page/dc-chargers" },
        { name: "CMS Software", href: "/page/charging-management-system" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us & Team", href: "/company/about-us" },
        { name: "Careers", href: "/page/careers" },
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
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section - IMAGE BANNER WITH OPACITY */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-about.png"
            alt="SIRIEM Team"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0,255,102) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
              About <span className="text-[#00FF66]">SIRIEM</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 max-w-4xl mx-auto leading-relaxed">
              Crafting client-centric solutions for the future of electric mobility
            </p>
          </motion.div>

          {/* Stats - NO ICONS, Clean Number Display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {stats. map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-[#00FF66]/20"
              >
                <h3 className="text-5xl md:text-6xl font-black text-[#00FF66] mb-3">{stat.value}</h3>
                <p className="text-neutral-300 font-semibold text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight">
                Our Story
              </h2>
              <div className="space-y-4 text-neutral-700 text-lg leading-relaxed">
                <p>
                  We craft client-centric solutions for charging and discharging commercial battery systems with specific focus on EV charging. 
                </p>
                <p>
                  Our AI-powered proprietary charging technology and expertise encompasses provision of future-ready features with complete interoperability across vehicle types and global protocols, yet tailored for Indian operational conditions.
                </p>
                <p className="font-bold text-black">
                  Our mission is to be a significant participant in the creation of a safe, reliable and secure charging infrastructure in India and globally.
                </p>
              </div>
            </motion. div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="/images/companyplaceholder1.png"
                alt="Our Story"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEW: What We Do Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="h-1 w-20 mx-auto mb-8 bg-[#00FF66] rounded-full" />
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
              What We Do
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Building the foundation for India's EV charging ecosystem
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-3xl overflow-hidden shadow-xl"
            >
              <img
                src="/images/companyplaceholder2.png"
                alt="What We Do"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {[
                "AI-powered charging technology with predictive analytics",
                "Complete interoperability across vehicle types and global protocols",
                "Future-ready features with modular, upgradeable architecture",
                "Tailored solutions for Indian operational conditions",
                "End-to-end deployment from site assessment to operations",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00FF66] flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-black" strokeWidth={3} />
                  </div>
                  <p className="text-neutral-700 text-lg leading-relaxed">{item}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CEO Section - Full Width Spotlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="h-1 w-20 mx-auto mb-8 bg-[#00FF66] rounded-full" />
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
              Leadership
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Guided by vision, driven by innovation
            </p>
          </motion.div>

          {/* CEO Card - Large & Prominent */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-br from-neutral-50 to-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#00FF66] mb-16"
          >
            <div className="grid md:grid-cols-5 gap-8 p-8 md:p-12">
              {/* CEO Image - TALLER for full body */}
              <div className="md:col-span-2">
                <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-xl">
                  <div className="absolute top-4 left-4 z-10 px-4 py-2 bg-[#00FF66] rounded-full shadow-lg">
                    <span className="text-black font-black text-sm uppercase tracking-wide">CEO</span>
                  </div>
                  <img
                    src={ceo. image}
                    alt={ceo.name}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </div>

              {/* CEO Content */}
              <div className="md:col-span-3 flex flex-col justify-center">
                <h3 className="text-4xl md:text-5xl font-black text-black mb-2">
                  {ceo. name}
                </h3>
                <p className="text-xl text-[#00FF66] font-bold mb-6">{ceo.role}</p>
                
                <div className="space-y-4 text-neutral-700 text-base leading-relaxed mb-6">
                  <p>{ceo.bio}</p>
                  <p>{ceo.longBio}</p>
                </div>

                <div className="mb-6 p-4 bg-neutral-50 rounded-xl">
                  <p className="text-sm text-neutral-700">
                    <span className="font-bold text-black">Education:</span> {ceo.education}
                  </p>
                </div>

                <a
                  href={ceo. linkedin}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded-full hover:bg-[#00FF66] hover:text-black transition-all duration-300 w-fit group"
                >
                  <Linkedin className="w-5 h-5" />
                  Connect on LinkedIn
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Leadership Team (4 members) - TALLER CARDS */}
          <div className="grid md:grid-cols-2 gap-8">
  {leadership.map((member, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-neutral-200 group"
    >
      {/* FIXED: Better image container with proper aspect ratio */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        
        <div className="absolute bottom-6 left-6 right-6">
          <h3 className="text-3xl font-black text-white mb-1 drop-shadow-lg">{member.name}</h3>
          <p className="text-[#00FF66] font-bold text-lg drop-shadow-md">{member. role}</p>
        </div>
      </div>

      <div className="p-6">
        <p className="text-neutral-700 text-sm leading-relaxed mb-4">{member.bio}</p>
        <div className="mb-4 p-3 bg-neutral-50 rounded-lg">
          <p className="text-xs text-neutral-600">
            <span className="font-bold text-black">Education:</span> {member.education}
          </p>
        </div>
        <a
          href={member.linkedin}
          className="inline-flex items-center gap-2 text-black hover:text-[#00FF66] font-bold text-sm transition-colors group"
        >
          <Linkedin className="w-4 h-4" />
          Connect
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.div>
  ))}
</div>
        </div>
      </section>

      {/* Advisory Board - 6 MEMBERS */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion. div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="h-1 w-20 mx-auto mb-8 bg-[#00FF66] rounded-full" />
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
              Advisory Board
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Expert advisors shaping our strategic direction
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advisors.map((advisor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 border border-neutral-200 group"
              >
                {/* TALLER IMAGE for advisors too */}
                <div className="relative h-80">
                  <img
                    src={advisor.image}
                    alt={advisor.name}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-black text-white leading-tight mb-1">{advisor.name}</h3>
                    <p className="text-[#00FF66] font-bold text-sm">{advisor.role}</p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-neutral-700 text-sm leading-relaxed mb-3 line-clamp-4">{advisor.bio}</p>
                  <div className="mb-3 p-2 bg-neutral-50 rounded-lg">
                    <p className="text-xs text-neutral-600">
                      <span className="font-bold">Education:</span> {advisor.education}
                    </p>
                  </div>
                  <a
                    href={advisor.linkedin}
                    className="inline-flex items-center gap-1 text-black hover:text-[#00FF66] font-bold text-xs transition-colors"
                  >
                    <Linkedin className="w-3 h-3" />
                    Connect
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-black to-neutral-900">
        <div className="max-w-4xl mx-auto text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Join Our Journey
            </h2>
            <p className="text-xl text-neutral-300 mb-10 leading-relaxed">
              Be part of the team building the future of sustainable mobility
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/page/careers"
                className="px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                View Open Positions
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="/contact-us"
                className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-[#00FF66] transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </a>
            </div>
          </motion. div>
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
        description="Enterprise EV charging for fleets, operators, and OEMs.  Building the future of sustainable mobility."
        sections={footerSections}
        socialLinks={footerSocials}
        copyright={`© ${new Date().getFullYear()} SIRIEM — All rights reserved. `}
        legalLinks={[
          { name: "Privacy Policy", href: "#" },
          { name: "Terms & Conditions", href: "#" },
        ]}
      />
    </div>
  );
};

export default AboutUs;