"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Check, Star, Zap, Shield, Gauge, TrendingUp, Users, Globe } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { Footer7 } from '@/components/ui/footer-7';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const OurOfferings = () => {
  const [acCarouselIndex, setAcCarouselIndex] = useState(0);
  const [dcCarouselIndex, setDcCarouselIndex] = useState(0);

  // AC Charger Data
  const acChargers = [
    {
      model: "SIRINX 3.3kW",
      power: "3.3kW",
      phase: "Single Phase",
      voltage: "230V AC",
      current: "16A",
      price: "₹45,000",
      image: "/images/ac-charger-3kw.png",
      features: ["Wall Mount", "RFID Auth", "OCPP 1.6", "IP5X"],
      ideal: "Home Charging"
    },
    {
      model: "SIRINX 7. 4kW",
      power: "7.4kW",
      phase: "Single Phase",
      voltage: "230V AC",
      current: "32A",
      price: "₹75,000",
      image: "/images/ac-charger-7kw.png",
      features: ["Type 2 Cable", "LCD Display", "Mobile App", "IK10"],
      ideal: "Residential & Workplace",
      badge: "Popular"
    },
    {
      model: "SIRINX 11kW",
      power: "11kW",
      phase: "Three Phase",
      voltage: "415V AC",
      current: "16A",
      price: "₹95,000",
      image: "/images/ac-charger-11kw.png",
      features: ["Pedestal Mount", "Wi-Fi/4G", "Dynamic Load", "Weatherproof"],
      ideal: "Commercial Fleets"
    },
    {
      model: "SIRINX 22kW",
      power: "22kW",
      phase: "Three Phase",
      voltage: "415V AC",
      current: "32A",
      price: "₹1,35,000",
      image: "/images/ac-charger-22kw.png",
      features: ["Fast Charging", "Multi-User", "Remote Monitor", "Energy Meter"],
      ideal: "Public Charging",
      badge: "Premium"
    },
    {
      model: "Bharat AC 10kW",
      power: "10kW",
      phase: "Three Phase",
      voltage: "415V AC",
      current: "16A per outlet",
      price: "₹1,20,000",
      image: "/images/ac-charger-bharat.png",
      features: ["3 Outlets", "IS 17017", "BEVC Compliant", "Industrial Socket"],
      ideal: "India Standard"
    },
  ];

  // DC Charger Data
  const dcChargers = [
    {
      model: "SIRINX 30kW",
      power: "30kW",
      guns: "1 Gun",
      current: "100A",
      price: "₹8,50,000",
      image: "/images/dc-charger-30kw.png",
      features: ["CCS2", "7\" HMI", "95% Efficiency", "Compact"],
      ideal: "Small Fleet Depots",
      chargingTime: "~1 hour"
    },
    {
      model: "SIRINX 60kW",
      power: "60kW",
      guns: "1 or 2 Guns",
      current: "200A",
      price: "₹14,50,000",
      image: "/images/dc-charger-60kw.png",
      features: ["Dynamic Load", "Dual Gun", "ISO 15118", "Liquid Cool"],
      ideal: "Commercial Charging",
      badge: "Popular",
      chargingTime: "~30 mins"
    },
    {
      model: "SIRINX 120kW",
      power: "120kW",
      guns: "1 or 2 Guns",
      current: "250A",
      price: "₹22,50,000",
      image: "/images/dc-charger-120kw.png",
      features: ["10. 4\" Touch", "Multi-Protocol", "Payment Gateway", "Floor Mount"],
      ideal: "Highway Stations",
      chargingTime: "~15-20 mins"
    },
    {
      model: "SIRINX 240kW",
      power: "240kW",
      guns: "2 or 4 Guns",
      current: "300A",
      price: "₹35,00,000",
      image: "/images/dc-charger-240kw.png",
      features: ["Simultaneous Charge", "Advanced Cooling", "Battery Backup", "Remote Diag"],
      ideal: "Fast Charging Hubs",
      badge: "High Power",
      chargingTime: "~10-15 mins"
    },
    {
      model: "SIRINX 360kW",
      power: "360kW",
      guns: "2 or 4 Guns",
      current: "400A",
      price: "₹45,00,000",
      image: "/images/dc-charger-360kw.png",
      features: ["Ultra-Fast", "Scalable", "Smart Grid", "Enterprise Grade"],
      ideal: "Ultra-Fast Corridors",
      badge: "Ultra-Fast",
      chargingTime: "~8-10 mins"
    },
  ];

  // Bestsellers
  const bestsellers = [
    { ... acChargers[1], category: "AC Charger" },
    { ...dcChargers[1], category: "DC Charger" },
    { name: "CMS Professional", price: "₹35,000/mo", image: "/images/hero-cms.png", category: "Software", rating: 4.9 },
    { ... acChargers[2], category: "AC Charger" },
    { ...dcChargers[2], category: "DC Charger" },
    { name: "OBC 6.6kW", price: "₹32,000", image: "/images/onboard-charger-6kw.png", category: "Onboard", rating: 4.8 },
  ];

  // Onboard Chargers
  const onboardChargers = [
    {
      model: "OBC 3.3kW",
      power: "3.3kW",
      voltage: "100-265V AC",
      price: "₹18,000",
      image: "/images/onboard-charger-3kw.png",
      features: ["Compact", ">92% Efficiency", "PFC", "Auto Grade"],
      applications: "2-Wheelers & Light EVs"
    },
    {
      model: "OBC 6.6kW",
      power: "6.6kW",
      voltage: "100-265V AC",
      price: "₹32,000",
      image: "/images/onboard-charger-6kw.png",
      features: ["Wide Input", "CAN Comm", "Thermal Mgmt", "IP67"],
      applications: "Passenger Cars",
      badge: "Popular"
    },
    {
      model: "OBC 11kW",
      power: "11kW",
      voltage: "180-265V AC",
      price: "₹55,000",
      image: "/images/onboard-charger-11kw.png",
      features: ["3-Phase", "V2G Ready", "Compact", "EMI/EMC"],
      applications: "Premium EVs"
    },
  ];

  const footerSections = [
    {
      title: "Products",
      links: [
        { name: "AC Chargers", href: "/our-offerings" },
        { name: "DC Chargers", href: "/our-offerings" },
        { name: "CMS Platform", href: "/our-offerings" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/company/about-us" },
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

      {/* HERO SECTION - 1 Large + 2 Small Cards */}
      <section className="pt-20 bg-neutral-800">
  <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
    {/* Large Hero Banner */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative rounded-3xl overflow-hidden shadow-2xl mb-6 group cursor-pointer h-[500px]"
    >
      <img
        src="/images/hero-ac-chargers.png"
        alt="AC Chargers"
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      
      <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight leading-none">
          AC CHARGERS
        </h1>
        <p className="text-xl text-neutral-200 mb-2 uppercase tracking-wider font-bold">
          Smart Charging Solutions
        </p>
        <p className="text-lg text-neutral-300 mb-8 leading-relaxed max-w-xl">
          Residential and commercial AC charging from 3. 3kW to 22kW.    OCPP compliant with smart connectivity.
        </p>
        <a
          href="#ac-chargers"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-white transition-all duration-300 w-fit group"
        >
          EXPLORE NOW
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.div>

    {/* Two Smaller Banners */}
    <div className="grid md:grid-cols-2 gap-6">
      {/* DC Chargers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative rounded-3xl overflow-hidden shadow-xl group cursor-pointer h-[280px]"
      >
        <img
          src="/images/hero-dc-chargers.png"
          alt="DC Fast Chargers"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        
        <div className="relative z-10 h-full flex flex-col justify-end p-8">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-2">DC FAST CHARGERS</h2>
          <p className="text-neutral-200 mb-4 text-sm">
            High-power 30kW-360kW platforms for rapid charging
          </p>
          <a
            href="#dc-chargers"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-[#00FF66] transition-all w-fit text-sm"
          >
            VIEW DC CHARGERS
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* CMS Platform */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative rounded-3xl overflow-hidden shadow-xl group cursor-pointer h-[280px]"
      >
        <img
          src="/images/hero-cms.png"
          alt="CMS Platform"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        
        <div className="relative z-10 h-full flex flex-col justify-end p-8">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-2">CMS PLATFORM</h2>
          <p className="text-neutral-200 mb-4 text-sm">
            Cloud-native charging management system
          </p>
          <a
            href="#cms"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-[#00FF66] transition-all w-fit text-sm"
          >
            EXPLORE CMS
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </motion.div>
    </div>
  </div>
</section>

      {/* BESTSELLERS SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-black mb-2">Bestsellers</h2>
            <div className="h-1 w-20 bg-[#00FF66] rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {bestsellers.map((product, idx) => (
              <motion. div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-neutral-200 group"
              >
                <div className="relative aspect-square bg-neutral-50 p-6">
                  {product.badge && (
                    <div className="absolute top-3 right-3 z-10 px-2. 5 py-1 bg-[#00FF66] text-black text-xs font-black rounded-full">
                      {product.badge}
                    </div>
                  )}
                  <img
                    src={product.image}
                    alt={product.model || product.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-neutral-500 mb-1">{product.category}</p>
                  <h3 className="font-black text-black mb-2 text-sm">{product.model || product.name}</h3>
                  <p className="text-xl font-black text-black mb-3">{product.price}</p>
                  <button className="w-full px-4 py-2 bg-black text-white font-bold rounded-lg hover:bg-[#00FF66] hover:text-black transition-all text-sm">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AC CHARGERS CAROUSEL SECTION */}
      <section id="ac-chargers" className="py-16 bg-neutral-50">
  <div className="max-w-7xl mx-auto px-6 md:px-10">
    <div className="mb-12">
      <h2 className="text-4xl font-black text-black mb-2">AC Charging Solutions</h2>
      <p className="text-neutral-600">Smart charging for homes, workplaces, and commercial facilities</p>
    </div>

    {/* Carousel Container - WITH PROPER PADDING FOR ARROWS */}
    <div className="relative px-16">
      <motion.div
        key={acCarouselIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-3xl overflow-hidden shadow-xl border border-neutral-200"
      >
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image Side */}
          <div className="relative aspect-square bg-neutral-50 rounded-2xl p-8 flex items-center justify-center">
            {acChargers[acCarouselIndex].badge && (
              <div className="absolute top-4 right-4 px-3 py-1. 5 bg-[#00FF66] text-black text-xs font-black rounded-full">
                {acChargers[acCarouselIndex].badge}
              </div>
            )}
            <img
              src={acChargers[acCarouselIndex].image}
              alt={acChargers[acCarouselIndex].model}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* Details Side */}
          <div className="flex flex-col justify-center">
            <h3 className="text-4xl font-black text-black mb-2">{acChargers[acCarouselIndex].model}</h3>
            <p className="text-[#00FF66] font-bold text-lg mb-6">{acChargers[acCarouselIndex].ideal}</p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-neutral-50 rounded-xl p-4">
                <p className="text-xs text-neutral-600 mb-1">Power</p>
                <p className="text-2xl font-black text-black">{acChargers[acCarouselIndex].power}</p>
              </div>
              <div className="bg-neutral-50 rounded-xl p-4">
                <p className="text-xs text-neutral-600 mb-1">Current</p>
                <p className="text-2xl font-black text-black">{acChargers[acCarouselIndex].current}</p>
              </div>
              <div className="bg-neutral-50 rounded-xl p-4 col-span-2">
                <p className="text-xs text-neutral-600 mb-1">Input</p>
                <p className="text-sm font-bold text-black">{acChargers[acCarouselIndex].phase}, {acChargers[acCarouselIndex].voltage}</p>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-2 mb-6">
              {acChargers[acCarouselIndex].features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#00FF66]" />
                  <span className="text-sm text-neutral-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Price & CTA */}
            <div className="flex items-center gap-4">
              <p className="text-3xl font-black text-black">Starting {acChargers[acCarouselIndex].price}</p>
              <button className="px-6 py-3 bg-[#00FF66] text-black font-bold rounded-full hover:bg-black hover:text-white transition-all">
                Get Quote
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation Arrows - VISIBLE & STYLED */}
      <button
        onClick={() => setAcCarouselIndex((prev) => (prev === 0 ? acChargers.length - 1 : prev - 1))}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-2xl border-2 border-neutral-200 flex items-center justify-center hover:bg-[#00FF66] hover:border-[#00FF66] transition-all z-10 group"
        aria-label="Previous"
      >
        <ChevronLeft className="w-7 h-7 text-black group-hover:text-black" strokeWidth={2.5} />
      </button>
      <button
        onClick={() => setAcCarouselIndex((prev) => (prev === acChargers. length - 1 ? 0 : prev + 1))}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-2xl border-2 border-neutral-200 flex items-center justify-center hover:bg-[#00FF66] hover:border-[#00FF66] transition-all z-10 group"
        aria-label="Next"
      >
        <ChevronRight className="w-7 h-7 text-black group-hover:text-black" strokeWidth={2.5} />
      </button>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {acChargers. map((_, idx) => (
          <button
            key={idx}
            onClick={() => setAcCarouselIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === acCarouselIndex ? 'w-8 bg-[#00FF66]' : 'w-2 bg-neutral-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  </div>
</section>

      {/* DC CHARGERS CAROUSEL SECTION */}
      <section id="dc-chargers" className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-6 md:px-10">
    <div className="mb-12">
      <h2 className="text-4xl font-black text-black mb-2">DC Fast Charging</h2>
      <p className="text-neutral-600">High-power fast chargers for fleets and public networks</p>
    </div>

    {/* Carousel Container - WITH PROPER PADDING FOR ARROWS */}
    <div className="relative px-16">
      <motion.div
        key={dcCarouselIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-3xl overflow-hidden shadow-xl border border-neutral-200"
      >
        <div className="grid md:grid-cols-2 gap-8 p-8">
          {/* Image Side */}
          <div className="relative aspect-square bg-neutral-50 rounded-2xl p-8 flex items-center justify-center">
            {dcChargers[dcCarouselIndex].badge && (
              <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#00FF66] text-black text-xs font-black rounded-full">
                {dcChargers[dcCarouselIndex].badge}
              </div>
            )}
            <img
              src={dcChargers[dcCarouselIndex].image}
              alt={dcChargers[dcCarouselIndex].model}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* Details Side */}
          <div className="flex flex-col justify-center">
            <h3 className="text-4xl font-black text-black mb-2">{dcChargers[dcCarouselIndex].model}</h3>
            <p className="text-[#00FF66] font-bold text-lg mb-6">{dcChargers[dcCarouselIndex].ideal}</p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-neutral-50 rounded-xl p-4">
                <p className="text-xs text-neutral-600 mb-1">Power</p>
                <p className="text-2xl font-black text-black">{dcChargers[dcCarouselIndex].power}</p>
              </div>
              <div className="bg-neutral-50 rounded-xl p-4">
                <p className="text-xs text-neutral-600 mb-1">Guns</p>
                <p className="text-2xl font-black text-black">{dcChargers[dcCarouselIndex].guns}</p>
              </div>
              <div className="bg-neutral-50 rounded-xl p-4">
                <p className="text-xs text-neutral-600 mb-1">Max Current</p>
                <p className="text-sm font-bold text-black">{dcChargers[dcCarouselIndex].current}</p>
              </div>
              <div className="bg-neutral-50 rounded-xl p-4">
                <p className="text-xs text-neutral-600 mb-1">Charge Time*</p>
                <p className="text-sm font-bold text-black">{dcChargers[dcCarouselIndex].chargingTime}</p>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-2 mb-6">
              {dcChargers[dcCarouselIndex].features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#00FF66]" />
                  <span className="text-sm text-neutral-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Price & CTA */}
            <div className="flex items-center gap-4">
              <p className="text-3xl font-black text-black">Starting {dcChargers[dcCarouselIndex].price}</p>
              <button className="px-6 py-3 bg-[#00FF66] text-black font-bold rounded-full hover:bg-black hover:text-white transition-all">
                Get Quote
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Navigation Arrows - VISIBLE & STYLED */}
      <button
        onClick={() => setDcCarouselIndex((prev) => (prev === 0 ? dcChargers.length - 1 : prev - 1))}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-2xl border-2 border-neutral-200 flex items-center justify-center hover:bg-[#00FF66] hover:border-[#00FF66] transition-all z-10 group"
        aria-label="Previous"
      >
        <ChevronLeft className="w-7 h-7 text-black group-hover:text-black" strokeWidth={2.5} />
      </button>
      <button
        onClick={() => setDcCarouselIndex((prev) => (prev === dcChargers.length - 1 ?  0 : prev + 1))}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-2xl border-2 border-neutral-200 flex items-center justify-center hover:bg-[#00FF66] hover:border-[#00FF66] transition-all z-10 group"
        aria-label="Next"
      >
        <ChevronRight className="w-7 h-7 text-black group-hover:text-black" strokeWidth={2.5} />
      </button>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {dcChargers.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setDcCarouselIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === dcCarouselIndex ? 'w-8 bg-[#00FF66]' : 'w-2 bg-neutral-300'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>

    <p className="text-center text-xs text-neutral-500 mt-6">
      * Charging time for 50kWh battery (varies by vehicle)
    </p>
  </div>
</section>

      {/* CMS PLATFORM SECTION - Feature Rich */}
      <section id="cms" className="py-16 bg-gradient-to-br from-neutral-900 to-black">
  <div className="max-w-7xl mx-auto px-6 md:px-10">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-black text-white mb-2">Charging Management System</h2>
      <p className="text-neutral-300 max-w-2xl mx-auto">
        Complete visibility and control over your charging network
      </p>
    </div>

    {/* Hero Dashboard Image */}
    <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-12">
      <img
        src="/images/cms-dashboard.png"
        alt="CMS Dashboard"
        className="w-full h-[500px] object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="absolute bottom-8 left-8 right-8">
        <h3 className="text-4xl font-black text-white mb-4">Monitor.  Manage.   Monetize.</h3>
        <p className="text-xl text-neutral-200 max-w-2xl">
          Real-time insights and control across your entire charging infrastructure
        </p>
      </div>
    </div>

    {/* Features Grid with Images */}
    <div className="grid md:grid-cols-2 gap-8 mb-12">
      {/* Feature 1 - With Image */}
      <div className="bg-neutral-800 rounded-2xl overflow-hidden shadow-xl">
        <img
          src="/images/cms-feature-monitoring.png"
          alt="Real-time Monitoring"
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <div className="w-12 h-12 rounded-xl bg-[#00FF66]/20 flex items-center justify-center mb-4">
            <Globe className="w-6 h-6 text-[#00FF66]" />
          </div>
          <h3 className="text-2xl font-black text-white mb-3">Real-Time Monitoring</h3>
          <p className="text-neutral-300 leading-relaxed">
            Live telemetry, session tracking, and proactive alerts.  24/7 NOC monitoring ensures maximum uptime.
          </p>
        </div>
      </div>

      {/* Feature 2 - With Image */}
      <div className="bg-neutral-800 rounded-2xl overflow-hidden shadow-xl">
        <img
          src="/images/cms-feature-analytics.png"
          alt="Analytics & Reporting"
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <div className="w-12 h-12 rounded-xl bg-[#00FF66]/20 flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-[#00FF66]" />
          </div>
          <h3 className="text-2xl font-black text-white mb-3">Advanced Analytics</h3>
          <p className="text-neutral-300 leading-relaxed">
            Comprehensive dashboards with usage patterns, revenue tracking, and customer behavior insights.
          </p>
        </div>
      </div>

      {/* Feature 3 - With Image */}
      <div className="bg-neutral-800 rounded-2xl overflow-hidden shadow-xl">
        <img
          src="/images/cms-feature-loadmgmt.png"
          alt="Load Management"
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <div className="w-12 h-12 rounded-xl bg-[#00FF66]/20 flex items-center justify-center mb-4">
            <Gauge className="w-6 h-6 text-[#00FF66]" />
          </div>
          <h3 className="text-2xl font-black text-white mb-3">Smart Load Management</h3>
          <p className="text-neutral-300 leading-relaxed">
            Dynamic load balancing optimizes power distribution across multiple chargers to reduce demand charges.
          </p>
        </div>
      </div>

      {/* Feature 4 - With Image */}
      <div className="bg-neutral-800 rounded-2xl overflow-hidden shadow-xl">
        <img
          src="/images/cms-feature-mobile.png"
          alt="Mobile Integration"
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <div className="w-12 h-12 rounded-xl bg-[#00FF66]/20 flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-[#00FF66]" />
          </div>
          <h3 className="text-2xl font-black text-white mb-3">White-Label Apps</h3>
          <p className="text-neutral-300 leading-relaxed">
            Custom branded mobile apps for iOS and Android with seamless user authentication and payments.
          </p>
        </div>
      </div>
    </div>

    {/* Platform Capabilities - Compact List */}
    <div className="bg-neutral-800 rounded-3xl p-8">
      <h3 className="text-2xl font-black text-white mb-6 text-center">Platform Capabilities</h3>
      <div className="grid md:grid-cols-3 gap-4">
        {[
          "OCPP 1.6 & 2.0. 1 Support",
          "Multi-tenant Architecture",
          "Payment Gateway Integration",
          "Custom Dashboards",
          "API Access",
          "Automated Firmware Updates",
          "Energy Management",
          "Remote Diagnostics",
          "24/7 Support",
        ].map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 text-neutral-200">
            <Check className="w-4 h-4 text-[#00FF66] flex-shrink-0" />
            <span className="text-sm">{item}</span>
          </div>
        ))}
      </div>
    </div>

    {/* CTA */}
    <div className="text-center mt-12">
      <button className="px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-white transition-all hover:scale-105 inline-flex items-center gap-2">
        Schedule Demo
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  </div>
</section>

      {/* ONBOARD CHARGERS SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-black mb-2">Onboard Chargers</h2>
            <p className="text-neutral-600">Compact, efficient OBC solutions for EV manufacturers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {onboardChargers.map((product, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-neutral-200 group"
              >
                <div className="relative aspect-square bg-neutral-50 p-8">
                  {product.badge && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-[#00FF66] text-black text-xs font-black rounded-full">
                      {product.badge}
                    </div>
                  )}
                  <img
                    src={product.image}
                    alt={product.model}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-black mb-1">{product.model}</h3>
                  <p className="text-sm text-neutral-600 mb-4">{product.applications}</p>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-neutral-50 rounded-lg p-3">
                      <p className="text-xs text-neutral-600 mb-0.5">Power</p>
                      <p className="text-lg font-black text-black">{product.power}</p>
                    </div>
                    <div className="bg-neutral-50 rounded-lg p-3">
                      <p className="text-xs text-neutral-600 mb-0.5">Voltage</p>
                      <p className="text-xs font-bold text-black">{product.voltage}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1. 5 mb-4">
                    {product.features.map((feature, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-neutral-100 rounded font-semibold text-neutral-700">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <p className="text-2xl font-black text-black mb-4">Starting {product.price}</p>

                  <button className="w-full px-4 py-3 bg-black text-white font-bold rounded-lg hover:bg-[#00FF66] hover:text-black transition-all">
                    Contact Sales
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-black to-neutral-900">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-black text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-neutral-300 mb-8">
            Let's discuss the perfect charging solution for your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact-us"
              className="px-8 py-4 bg-[#00FF66] text-black font-bold rounded-full hover:bg-white transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              Request Quote
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/contact-us"
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-[#00FF66] transition-all hover:scale-105"
            >
              Talk to Expert
            </a>
          </div>
        </div>
      </section>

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
    </div>
  );
};

export default OurOfferings;