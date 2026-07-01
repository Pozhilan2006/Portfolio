"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { personalInfo } from "@/data/portfolioData";
import { ArrowRight, FileText, Mail, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import ParticleBackground from "../ParticleBackground";

// Dynamically load the R3F TechSphere on client-side to optimize Lighthouse performance
const TechSphere = dynamic(() => import("../TechSphere"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] md:h-[400px] flex items-center justify-center">
      <div className="h-40 w-40 rounded-full border border-primary/20 border-t-primary animate-spin" />
    </div>
  )
});

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background visual components */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      <ParticleBackground />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            {/* Status indicator badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-code-green/20 bg-code-green/5 text-code-green text-[10px] font-mono tracking-widest uppercase mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-code-green animate-pulse"></span>
              Available for Opportunities
            </motion.div>

            {/* Title / Name */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
              Hi, I am <br className="sm:hidden" />
              <span className="text-gradient font-extrabold">{personalInfo.name}</span>
            </motion.h1>

            {/* Role */}
            <motion.h2 variants={itemVariants} className="text-base sm:text-lg md:text-xl font-mono text-primary font-medium tracking-wide mb-6">
              {personalInfo.title}
            </motion.h2>

            {/* Bio summary */}
            <motion.p variants={itemVariants} className="text-sm md:text-base text-muted-fg leading-relaxed max-w-2xl mb-8">
              {personalInfo.subTitle} {personalInfo.bio.slice(0, 140)}...
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link
                href="#projects"
                className="inline-flex items-center justify-center h-12 px-6 rounded-lg bg-primary text-xs font-mono font-medium text-bg hover:bg-primary-hover transition-all gap-2 group shadow-md"
              >
                View Projects
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center h-12 px-6 rounded-lg border border-border-color bg-card-bg/30 text-xs font-mono font-medium text-fg hover:bg-card-bg hover:border-primary/30 transition-all gap-2"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </Link>
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center justify-center h-12 px-6 rounded-lg border border-border-color bg-card-bg/30 text-xs font-mono font-medium text-fg hover:bg-card-bg hover:border-primary/30 transition-all gap-2"
              >
                <FileText className="h-4 w-4" />
                Download Resume
              </a>
            </motion.div>

            {/* Tech badges footer */}
            <motion.div variants={itemVariants} className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 opacity-60">
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-fg">
                <span className="text-code-green">🌍</span>
                <span>Open to Relocation</span>
              </div>
              <div className="text-[11px] font-mono text-muted-fg">
                <span>Core: TypeScript & Python</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Futuristic profile avatar frame */}
          <div className="lg:col-span-5 flex items-center justify-center w-full relative">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[320px] aspect-square flex items-center justify-center"
            >
              {/* Rotating outer dash ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-primary/45 p-6"
              />

              {/* Pulsing glow ring */}
              <div className="absolute inset-4 rounded-full border border-primary/20 bg-primary/5 animate-pulse" />

              {/* Profile Image container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border border-border-color bg-card-bg shadow-2xl p-1.5 z-10">
                <div className="h-full w-full rounded-full overflow-hidden relative">
                  <img
                    src="/profile.jpg"
                    alt="Pozhilan A"
                    className="object-cover h-full w-full transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Tech telemetry annotations */}
              <div className="absolute -top-3 -right-3 font-mono text-[9px] text-code-green bg-code-green/10 px-2 py-0.5 rounded border border-code-green/20 backdrop-blur-sm z-20">
                SYS::ONLINE
              </div>
              <div className="absolute -bottom-3 -left-3 font-mono text-[9px] text-muted-fg bg-card-bg/80 px-2 py-0.5 rounded border border-border-color/50 backdrop-blur-sm z-20">
                LOC::COIMBATORE
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
