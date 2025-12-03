"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  CheckCircle2,
  Clock,
  Building2
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Footer7 } from '@/components/ui/footer-7';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      details: [
        "SIRIEM Electromotive Pvt. Ltd.",
        "Bengaluru, Karnataka",
        "India - 560001"
      ],
      link: "https://maps.google.com",
      linkText: "Get Directions",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      details: [
        "+91 80 1234 5678",
        "Mon - Fri: 9:00 AM - 6:00 PM IST",
        "Emergency Support: 24/7"
      ],
      link: "tel:+918012345678",
      linkText: "Call Now",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      details: [
        "info@sirielectromotive.com",
        "support@sirielectromotive. com",
        "Response within 24 hours"
      ],
      link: "mailto:info@sirielectromotive.com",
      linkText: "Send Email",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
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

      {/* Hero Section with City Skyline */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Background Image - City Skyline */}
        <div className="absolute inset-0">
          <img
            src="/images/contact-hero-city.png"
            alt="Contact SIRIEM"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/95 via-neutral-800/90 to-black/95" />
        </div>

        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5" 
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0,255,102) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative Dots */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-[#00FF66]" />
              <div className="w-2 h-2 rounded-full bg-[#00FF66]/70" />
              <div className="w-2 h-2 rounded-full bg-[#00FF66]/40" />
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
              <span className="text-[#00FF66]">CONTACT</span> US
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 max-w-3xl mx-auto leading-relaxed">
              Need an expert?   We're here to help.   Reach out and we'll get back to you shortly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white relative">
        {/* Subtle background accent */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-50 to-white" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-3 gap-8 -mt-32">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-neutral-100 hover:border-[#00FF66] transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-[#00FF66]/10 flex items-center justify-center mb-6 group-hover:bg-[#00FF66] transition-colors duration-300">
                  <div className="text-[#00FF66] group-hover:text-black transition-colors duration-300">
                    {info.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-black text-black mb-4">{info.title}</h3>

                {/* Details */}
                <div className="space-y-2 mb-6">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-neutral-600 text-sm leading-relaxed">
                      {detail}
                    </p>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={info.link}
                  className="inline-flex items-center gap-2 text-[#00FF66] font-bold text-sm hover:gap-3 transition-all group-hover:text-black"
                >
                  {info.linkText}
                  <span className="transition-transform">→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-8">
                <div className="h-1 w-20 mb-6 bg-[#00FF66] rounded-full" />
                <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
                  Send Us a Message
                </h2>
                <p className="text-neutral-600 text-lg">
                  Fill out the form below and our team will respond within 24 hours
                </p>
              </div>

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-12 shadow-2xl border-2 border-[#00FF66] text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-[#00FF66] mx-auto mb-6" />
                  <h3 className="text-3xl font-black text-black mb-4">Message Sent!</h3>
                  <p className="text-neutral-600 text-lg">
                    Thank you for reaching out.   We'll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-3xl p-8 shadow-2xl border border-neutral-200"
                >
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-bold text-black mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                        placeholder="Your name"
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
                        placeholder="your@email. com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e. target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-bold text-black mb-2">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-black mb-2">Company</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                        placeholder="Your company"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e. target.value })}
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-bold text-black mb-2">Subject *</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors"
                      placeholder="What can we help you with?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    />
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-bold text-black mb-2">Message *</label>
                    <textarea
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-[#00FF66] focus:outline-none transition-colors resize-none"
                      placeholder="Tell us more about your requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ... formData, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-black hover:text-white transition-all duration-300 hover:scale-105 shadow-xl inline-flex items-center justify-center gap-2 group"
                  >
                    Send Message
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map & Additional Info */}
            <motion. div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-neutral-200">
  <a 
    href="https://maps.google.com/?q=Bengaluru,Karnataka,India" 
    target="_blank" 
    rel="noopener noreferrer"
    className="block relative h-[400px] group"
  >
    <img
      src="/images/map-placeholder.png"
      alt="SIRIEM Location Map"
      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
      <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl">
        <span className="text-black font-bold">Click to Open in Google Maps</span>
      </div>
    </div>
  </a>
  <div className="p-6 bg-gradient-to-br from-neutral-900 to-black">
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-lg bg-[#00FF66] flex items-center justify-center flex-shrink-0">
        <Building2 className="w-5 h-5 text-black" />
      </div>
      <div>
        <h4 className="text-white font-bold mb-1">Head Office</h4>
        <p className="text-neutral-300 text-sm leading-relaxed">
          SIRIEM Electromotive Pvt. Ltd. <br />
          Bengaluru, Karnataka<br />
          India - 560001
        </p>
      </div>
    </div>
  </div>
</div>

              {/* Business Hours */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-neutral-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#00FF66]/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-[#00FF66]" />
                  </div>
                  <h3 className="text-2xl font-black text-black">Business Hours</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM IST" },
                    { day: "Saturday", hours: "10:00 AM - 2:00 PM IST" },
                    { day: "Sunday", hours: "Closed" },
                    { day: "Emergency Support", hours: "24/7 Available" },
                  ].map((schedule, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-neutral-100 last:border-0">
                      <span className="text-neutral-700 font-medium">{schedule.day}</span>
                      <span className="text-black font-bold">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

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
        description="Enterprise EV charging for fleets, operators, and OEMs.   Building the future of sustainable mobility."
        sections={footerSections}
        socialLinks={footerSocials}
        copyright={`© ${new Date().getFullYear()} SIRIEM — All rights reserved.   `}
        legalLinks={[
          { name: "Privacy Policy", href: "#" },
          { name: "Terms & Conditions", href: "#" },
        ]}
      />
    </div>
  );
};

export default ContactUs;