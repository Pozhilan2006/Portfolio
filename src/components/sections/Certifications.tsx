"use client";

import React from "react";
import { certifications } from "@/data/portfolioData";
import { ShieldCheck, Calendar, Bookmark, Award, HelpCircle, Server, Terminal, Code, Cpu, Database, Network } from "lucide-react";
import { motion } from "framer-motion";

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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

  // Helper icons to represent the technology progression
  const stepIcons = [
    Terminal, // Python Basic
    Cpu,      // Python OOP
    Code,     // JS Basic
    Network,  // Cloud Foundations
    Database, // Data Management
    Server    // Java Foundations
  ];

  return (
    <section id="certifications" className="py-20 bg-bg/50 border-t border-border-color relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Knowledge Timeline
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Skill Acquisition Path
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            A chronological timeline showing the development of skills across scripting, web infrastructure, cloud virtualization, and object design.
          </p>
        </div>

        {/* Vertical learning path timeline */}
        <div className="relative">
          {/* Central timeline core vertical line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-px bg-border-color/60 -translate-x-1/2 hidden md:block" />
          <div className="absolute left-6 top-4 bottom-4 w-px bg-border-color/60 md:hidden" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {certifications.map((cert, idx) => {
              const StepIcon = stepIcons[idx] || Award;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`flex flex-col md:flex-row items-stretch gap-8 relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline bullet node */}
                  <div className="absolute left-6 md:left-1/2 h-8 w-8 rounded-full bg-bg border border-border-color flex items-center justify-center -translate-x-1/2 z-20 shadow-md">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  </div>

                  {/* Left Column: Progress Step Indicator */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:text-right flex flex-col justify-center">
                    <div className={`flex flex-col ${isEven ? "md:items-start" : "md:items-end"} items-start`}>
                      <span className="text-[10px] font-mono text-code-green uppercase tracking-widest block mb-1">
                        Step 0{idx + 1} // Progression
                      </span>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="p-1 rounded bg-primary/10 text-primary border border-primary/20">
                          <StepIcon className="h-4 w-4" />
                        </span>
                        <h4 className="text-sm font-bold text-fg font-mono">
                          {idx === 0 && "Python Fundamentals"}
                          {idx === 1 && "Modular OOP Automation"}
                          {idx === 2 && "Interactive Web Dynamics"}
                          {idx === 3 && "Cloud Infrastructure Setup"}
                          {idx === 4 && "Structured Data Lifecycles"}
                          {idx === 5 && "Strict Object Design"}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono text-muted-fg bg-card-bg/40 px-2 py-0.5 rounded border border-border-color/30">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Expandable Certification Details Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0">
                    <div className="glass-panel rounded-xl p-6 hover:border-primary/20 transition-all border border-border-color relative">
                      {/* Header elements */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <span className="text-[10px] font-mono text-code-green uppercase tracking-wider block">
                            {cert.issuer}
                          </span>
                          <h3 className="text-sm font-bold text-fg mt-1">
                            {cert.title}
                          </h3>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-500 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/20 whitespace-nowrap">
                          <ShieldCheck className="h-3 w-3" />
                          <span>{cert.status.toUpperCase()}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-muted-fg leading-relaxed mb-4">
                        {cert.description}
                      </p>

                      {/* Why it mattered (Journey Integration) */}
                      <div className="bg-card-bg/25 border border-border-color/20 rounded-lg p-3.5 mb-4">
                        <span className="text-[9px] font-mono text-code-green uppercase tracking-widest block mb-1">
                          Why it mattered:
                        </span>
                        <p className="text-xs text-muted-fg leading-relaxed italic">
                          "{cert.whyItMattered}"
                        </p>
                      </div>

                      {/* Technical breakdown grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border-color/30 text-[10px] font-mono">
                        {/* Skills acquired */}
                        <div>
                          <span className="text-muted-fg block mb-1.5">// Skills Acquired:</span>
                          <div className="flex flex-wrap gap-1">
                            {cert.skillsAcquired.map((skill) => (
                              <span key={skill} className="bg-muted-bg text-fg px-1.5 py-0.5 rounded border border-border-color/20 text-[9px]">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Technologies learned */}
                        <div>
                          <span className="text-muted-fg block mb-1.5">// Tech Stack:</span>
                          <div className="flex flex-wrap gap-1">
                            {cert.technologiesLearned.map((tech) => (
                              <span key={tech} className="bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 text-[9px]">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer credential parameters */}
                      <div className="flex justify-between items-center text-[8px] font-mono text-muted-fg border-t border-border-color/30 pt-3 mt-4">
                        <span>Type: {cert.credentialType}</span>
                        {cert.credentialId && (
                          <span>ID: {cert.credentialId}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
