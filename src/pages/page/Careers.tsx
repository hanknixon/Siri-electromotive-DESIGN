"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  DollarSign, 
  Clock, 
  ArrowRight, 
  Users, 
  TrendingUp, 
  Heart, 
  Zap,
  Briefcase,
  Send,
  CheckCircle2
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Footer7 } from '@/components/ui/footer-7';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Careers = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    linkedin: '',
    resume: null,
    coverLetter: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  // Why Join Us Benefits
  const benefits = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Fast-Growing Company",
      description: "Be part of India's EV revolution.  Join a rapidly scaling organization at the forefront of sustainable mobility.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Great Colleagues",
      description: "Work with industry veterans from IITs, NITs, and global leaders like Bosch, Nissan, and Hyundai.",
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Take Charge",
      description: "Own your projects end-to-end. Make real impact on India's charging infrastructure from day one.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Latest Technology Stack",
      description: "Work with cutting-edge AI, IoT, OCPP protocols, and cloud-native architectures shaping the future of mobility.",
    },
  ];

  // Open Positions
  const openPositions = [
    {
      title: "Senior Hardware Engineer",
      department: "Engineering",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹15-25 LPA",
      description: "Design and develop AC/DC charging hardware.  Experience with power electronics, EMI/EMC testing, and charging protocols required.",
      requirements: ["5+ years in power electronics", "OCPP protocol knowledge", "Circuit design expertise"],
    },
    {
      title: "Embedded Software Engineer",
      department: "Engineering",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹12-20 LPA",
      description: "Develop firmware for EV chargers.  Work with RTOS, communication protocols, and real-time embedded systems.",
      requirements: ["3+ years embedded C/C++", "RTOS experience", "CAN/Modbus protocols"],
    },
    {
      title: "Full Stack Developer (CMS Platform)",
      department: "Software",
      location: "Bangalore / Remote",
      type: "Full Time",
      salary: "₹10-18 LPA",
      description: "Build cloud-native CMS platform. React, Node.js, microservices architecture, and real-time data visualization.",
      requirements: ["React & Node.js expertise", "AWS/Azure experience", "WebSocket & REST APIs"],
    },
    {
      title: "Product Manager - Charging Solutions",
      department: "Product",
      location: "Bangalore",
      type: "Full Time",
      salary: "₹18-30 LPA",
      description: "Define product roadmap for charging hardware and software.   Work with engineering, sales, and customers to drive product-market fit.",
      requirements: ["5+ years product management", "EV/automotive industry", "Technical background"],
    },
    {
      title: "Field Application Engineer",
      department: "Technical Support",
      location: "Multiple Cities",
      type: "Full Time",
      salary: "₹8-15 LPA",
      description: "Deploy and support charging infrastructure at customer sites. Troubleshoot technical issues and train customers.",
      requirements: ["Electrical/Electronics degree", "Customer-facing experience", "Willing to travel"],
    },
    {
      title: "Business Development Manager",
      department: "Sales",
      location: "Mumbai / Delhi",
      type: "Full Time",
      salary: "₹12-22 LPA",
      description: "Drive B2B sales for fleet operators and CPOs. Build relationships with enterprise customers and close deals.",
      requirements: ["5+ years B2B sales", "EV/energy sector experience", "Strong network in fleets/logistics"],
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    // Handle form submission logic here
  };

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

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/careers-hero.png"
            alt="Careers at SIRIEM"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-neutral-900/90" />
        </div>

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0,255,102) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <motion.  div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
              Build the <span className="text-[#00FF66]">Future</span> with Us
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Join our mission to electrify India.  Work on cutting-edge EV charging technology and make a real impact on sustainable mobility.
            </p>
            <a
              href="#open-positions"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 shadow-xl"
            >
              View Open Positions
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Life at SIRIEM - Image Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
              Life at SIRIEM
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Innovation, collaboration, and impact - every single day
            </p>
          </motion.div>

          {/* Masonry-style Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { img: "/images/career-culture-1.png", span: "row-span-2" },
              { img: "/images/career-culture-2.png", span: "" },
              { img: "/images/career-culture-3.png", span: "" },
              { img: "/images/career-culture-4.png", span: "row-span-2" },
              { img: "/images/career-culture-5.png", span: "" },
              { img: "/images/career-culture-6.png", span: "" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group ${item.span}`}
              >
                <img
                  src={item.img}
                  alt={`Life at SIRIEM ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Join Us */}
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
              Why Join Us
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              More than just a job - it's a mission
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits. map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-200 group hover:border-[#00FF66]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00FF66]/10 flex items-center justify-center mb-4 group-hover:bg-[#00FF66] transition-colors duration-300">
                  <div className="text-[#00FF66] group-hover:text-black transition-colors duration-300">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{benefit.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{benefit.description}</p>
              </motion. div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="py-20 bg-white">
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
              Open Positions
            </h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              Find your perfect role and start making an impact
            </p>
          </motion.div>

          <div className="space-y-6">
            {openPositions.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="bg-white border-2 border-neutral-200 rounded-2xl p-6 md:p-8 hover:border-[#00FF66] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#00FF66]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00FF66] transition-colors duration-300">
                        <Briefcase className="w-5 h-5 text-[#00FF66] group-hover:text-black transition-colors duration-300" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-black mb-1">{job.title}</h3>
                        <p className="text-[#00FF66] font-bold">{job.department}</p>
                      </div>
                    </div>
                    <p className="text-neutral-700 mb-4 leading-relaxed">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.requirements.map((req, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-neutral-100 text-neutral-700 text-xs font-semibold rounded-full"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 md:items-end">
                    <div className="flex items-center gap-2 text-neutral-600 text-sm">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600 text-sm">
                      <Clock className="w-4 h-4" />
                      {job.type}
                    </div>
                    <div className="flex items-center gap-2 text-neutral-600 text-sm font-bold">
                      <DollarSign className="w-4 h-4" />
                      {job.salary}
                    </div>
                  </div>
                </div>

                <a
                  href="#application-form"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded-full hover:bg-[#00FF66] hover:text-black transition-all duration-300 group/btn"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-20 bg-gradient-to-br from-neutral-50 to-white">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="h-1 w-20 mx-auto mb-8 bg-[#00FF66] rounded-full" />
            <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
              Apply Now
            </h2>
            <p className="text-xl text-neutral-600">
              Take the first step towards an exciting career at SIRIEM
            </p>
          </motion. div>

          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-12 shadow-2xl border-2 border-[#00FF66] text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-[#00FF66] mx-auto mb-6" />
              <h3 className="text-3xl font-black text-black mb-4">Application Submitted! </h3>
              <p className="text-neutral-600 text-lg">
                Thank you for applying.  Our team will review your application and get back to you soon.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-neutral-200"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-bold text-black mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e. target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-black mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                    value={formData. email}
                    onChange={(e) => setFormData({ ...formData, email: e.target. value })}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-bold text-black mb-2">Phone *</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
  <label className="block text-sm font-bold text-black mb-2">Position Applying For *</label>
  <select
    required
    className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors bg-white text-black font-medium appearance-none cursor-pointer
    bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3. org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e')] 
    bg-[length:1. 5rem] bg-[right_0.75rem_center] bg-no-repeat
    hover:border-neutral-300"
    value={formData.position}
    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
  >
    <option value="" className="text-neutral-500">Select a position</option>
    {openPositions.map((job, idx) => (
      <option 
        key={idx} 
        value={job.title}
        className="text-black py-2"
      >
        {job. title}
      </option>
    ))}
  </select>
</div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-bold text-black mb-2">LinkedIn Profile</label>
                <input
                  type="url"
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-bold text-black mb-2">Resume/CV * (PDF only)</label>
                <input
                  type="file"
                  required
                  accept=".pdf"
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                  onChange={(e) => setFormData({ ... formData, resume: e.target.files?.[0] || null })}
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-bold text-black mb-2">Cover Letter *</label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors resize-none"
                  placeholder="Tell us why you're interested in this role and what makes you a great fit..."
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-black hover:text-white transition-all duration-300 hover:scale-105 shadow-xl inline-flex items-center justify-center gap-2 group"
              >
                Submit Application
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.form>
          )}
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
        description="Enterprise EV charging for fleets, operators, and OEMs.   Building the future of sustainable mobility."
        sections={footerSections}
        socialLinks={footerSocials}
        copyright={`© ${new Date().getFullYear()} SIRIEM — All rights reserved.  `}
        legalLinks={[
          { name: "Privacy Policy", href: "#" },
          { name: "Terms & Conditions", href: "#" },
        ]}
      />
    </div>
  );
};

export default Careers;