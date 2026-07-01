"use client";

import React from "react";
import { experiences } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants: any = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="experience" className="py-20 bg-bg relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Career History
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Operational Logs
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            Operational timelines outlining system design, development, and maintenance sprints in enterprise and remote startup environments.
          </p>
        </div>

        {/* Timeline Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative border-l border-border-color pl-6 ml-2 sm:ml-4 flex flex-col gap-12"
        >
          {experiences.map((exp, idx) => (
            <motion.div key={idx} variants={cardVariants} className="relative">
              {/* Timeline marker */}
              <div className="absolute h-5 w-5 rounded-full bg-bg border-2 border-primary -left-[37px] top-0 flex items-center justify-center">
                <Briefcase className="h-2.5 w-2.5 text-primary" />
              </div>

              {/* Card content */}
              <div className="glass-panel rounded-xl p-6 sm:p-8">
                {/* Header row */}
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-fg">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-primary mt-1">
                      <span>{exp.company}</span>
                      <span className="text-neutral-600">•</span>
                      <span className="flex items-center gap-1 text-muted-fg">
                        <MapPin className="h-3 w-3" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-muted-bg text-xs font-mono text-muted-fg border border-border-color/30">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </div>
                </div>

                {/* Description bullets */}
                <div className="mb-6">
                  <h4 className="font-mono text-xs text-code-green mb-2">// Primary Responsibilities</h4>
                  <ul className="space-y-2">
                    {exp.description.map((desc, dIdx) => (
                      <li key={dIdx} className="text-xs sm:text-sm text-muted-fg leading-relaxed flex gap-2">
                        <span className="text-code-green font-bold mt-0.5">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="font-mono text-xs text-code-green mb-2">// Key Achievements</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="text-xs sm:text-sm text-muted-fg leading-relaxed flex gap-2 items-start">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div>
                  <h4 className="font-mono text-[10px] text-code-green tracking-wider uppercase mb-3">
                    // Deployment Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded bg-primary/5 text-primary text-[10px] font-mono border border-primary/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
