"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface Product {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

interface ProductShowcaseProps {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImageUrl: string;
  products: Product[];
}

export function ProductShowcase({
  heroTitle,
  heroSubtitle,
  heroDescription,
  heroImageUrl,
  products,
}: ProductShowcaseProps) {
  return (
    <section className="bg-neutral-900 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Hero Card - Large */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl mb-8 group cursor-pointer"
        >
          <div className="relative h-[500px] md:h-[600px]">
            <img
              src={heroImageUrl}
              alt={heroTitle}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tight leading-none"
              >
                {heroTitle}
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-xl md:text-2xl text-neutral-300 mb-2 uppercase tracking-wider font-bold"
              >
                {heroSubtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-lg text-neutral-200 mb-8 max-w-xl leading-relaxed"
              >
                {heroDescription}
              </motion.p>

              <motion.a
                href="/our-offerings"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold rounded-full hover:bg-[#00FF66] hover:text-black transition-all duration-300 w-fit group/btn"
              >
                SHOP NOW
                <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Three Product Cards - Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products. map((product, index) => (
            <motion.a
              key={index}
              href={product.link}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-[400px]">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2 tracking-tight">
                    {product.title}
                  </h3>
                  <p className="text-sm text-neutral-300 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded-full hover:bg-[#00FF66] hover:text-black transition-all duration-300 w-fit text-sm uppercase tracking-wide group-hover:gap-3">
                    SHOP NOW
                    <ArrowRight className="w-4 h-4 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}