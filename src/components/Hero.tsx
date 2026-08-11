'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Building2, Users } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-950">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80"
          alt="Construction site"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/40" />
        <div className="absolute inset-0 grid-pattern" />
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/30 text-accent-300 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
            Building Nepal Since 2008
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
          >
            We build the
            <span className="block text-accent-400 italic">structures</span>
            that shape tomorrow.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-200 leading-relaxed mb-8 max-w-2xl"
          >
            Oxford Constructions is Nepal's trusted partner for residential, commercial, and
            infrastructure projects. From the heart of Kathmandu to the foothills of the Himalayas —
            we build with precision, integrity, and care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/projects" className="btn-primary text-base">
              View Our Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-md transition border border-white/20"
            >
              Request a Consultation
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl"
          >
            {[
              { icon: Building2, value: '150+', label: 'Projects Delivered' },
              { icon: Users, value: '50+', label: 'Expert Specialists' },
              { icon: Award, value: '16+', label: 'Years of Excellence' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className="w-5 h-5 text-accent-400" />
                </div>
                <div className="text-3xl md:text-4xl font-display font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm text-brand-300 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs uppercase tracking-widest flex flex-col items-center gap-2">
        <span>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
