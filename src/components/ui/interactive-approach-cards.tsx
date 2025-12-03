"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ApproachItem {
  id: string;
  title: string;
  description: string;
  steps: string[];
  imageUrl: string;
  icon: React.ReactNode;
  highlightText: string;
  highlightSubtext: string;
}

interface InteractiveApproachCardsProps {
  items: ApproachItem[];
}

export function InteractiveApproachCards({ items }: InteractiveApproachCardsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex];

  return (
    <section className="relative bg-white py-16 md:py-20 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]" 
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(0,0,0) 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#00FF66] text-base md:text-4xl font-black uppercase tracking-wider mb-4">
              OUR APPROACH
            </h2>
            <p className="text-black text-2xl md:text-2xl lg:text-3xl font-bold max-w-2xl leading-tight">
              We offer a range of creative and digital services to help you bring your vision to life. 
            </p>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Sidebar - Navigation */}
          <div className="lg:col-span-5 space-y-3">
            {items.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 group ${
                  activeIndex === index
                    ? 'bg-black shadow-lg'
                    : 'bg-neutral-100 hover:bg-neutral-200'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm font-bold ${
                        activeIndex === index ? 'text-[#00FF66]' : 'text-neutral-500'
                      }`}
                    >
                      {item.id}
                    </span>
                    <span
                      className={`text-base md:text-lg font-bold ${
                        activeIndex === index ? 'text-white' : 'text-black'
                      }`}
                    >
                      {item. title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 transition-all duration-300 ${
                      activeIndex === index
                        ? 'text-white translate-x-1'
                        : 'text-neutral-500 group-hover:translate-x-1'
                    }`}
                  />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion. div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="relative"
              >
                {/* Image Card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={activeItem. imageUrl}
                    alt={activeItem.title}
                    className="w-full h-[350px] md:h-[450px] object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80";
                    }}
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Glassmorphism Icon Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                    className="absolute top-6 left-6 w-14 h-14 rounded-2xl backdrop-blur-md bg-[#00FF66]/20 border border-[#00FF66]/30 flex items-center justify-center shadow-lg"
                    style={{
                      boxShadow: '0 8px 32px 0 rgba(0, 255, 102, 0.2)',
                    }}
                  >
                    <div className="text-[#00FF66] scale-110 drop-shadow-[0_0_8px_rgba(0,255,102,0.5)]">
                      {activeItem.icon}
                    </div>
                  </motion.div>

                  {/* Glassmorphism Highlight Card */}
                  <motion. div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="absolute bottom-6 right-6 backdrop-blur-md bg-[#00FF66]/20 border border-[#00FF66]/30 rounded-2xl p-5 shadow-2xl max-w-[240px] group cursor-pointer hover:bg-[#00FF66]/30 transition-all"
                    style={{
                      boxShadow: '0 8px 32px 0 rgba(0, 255, 102, 0.3)',
                    }}
                  >
                    <p className="text-white text-sm font-bold leading-tight mb-2 drop-shadow-md">
                      {activeItem. highlightText}
                    </p>
                    <div className="flex items-center gap-2 text-[#00FF66]">
                      <span className="text-xs font-semibold uppercase tracking-wide drop-shadow-md">
                        {activeItem.highlightSubtext}
                      </span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform drop-shadow-md" />
                    </div>
                  </motion.div>
                </div>

                {/* Description & Features */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="mt-6 space-y-5"
                >
                  <p className="text-neutral-700 text-base md:text-lg leading-relaxed">
                    {activeItem.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeItem. steps.map((step, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + idx * 0.1 }}
                        className="flex items-center gap-3 bg-neutral-50 rounded-xl px-4 py-3 border border-neutral-200"
                      >
                        <div className="w-1. 5 h-1.5 rounded-full bg-[#00FF66]" />
                        <span className="text-black text-sm font-medium">
                          {step}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}