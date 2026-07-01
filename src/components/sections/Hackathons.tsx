"use client";

import React from "react";
import { hackathons } from "@/data/portfolioData";
import { Award, Code2, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Hackathons() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="hackathons" className="py-20 bg-bg relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Competitions & Sprints
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Hackathon Submissions
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            Rapid prototyping logs. Building minimum viable software products, auditing smart contracts, and implementing computer vision packages under tight timelines.
          </p>
        </div>

        {/* Hackathons Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {hackathons.map((hack, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="glass-panel rounded-xl p-6 flex flex-col justify-between hover:border-primary/20 transition-all group"
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-muted-fg bg-muted-bg px-2 py-0.5 rounded border border-border-color/30">
                    <Calendar className="h-3 w-3" />
                    {hack.date}
                  </div>
                </div>

                {/* Title and role */}
                <h3 className="text-base font-bold text-fg mb-1 group-hover:text-primary transition-colors">
                  {hack.title}
                </h3>
                <span className="text-[10px] font-mono text-code-green uppercase tracking-wider block mb-4">
                  Role: {hack.role}
                </span>

                {/* Problem solved */}
                <div className="mb-4">
                  <span className="text-[10px] font-mono text-muted-fg block mb-1 uppercase tracking-widest">
                    // THE CHALLENGE
                  </span>
                  <p className="text-xs text-muted-fg leading-relaxed">
                    {hack.problem}
                  </p>
                </div>

                {/* Outcome */}
                <div className="mb-6">
                  <span className="text-[10px] font-mono text-muted-fg block mb-1 uppercase tracking-widest">
                    // THE OUTCOME
                  </span>
                  <p className="text-xs text-muted-fg leading-relaxed">
                    {hack.outcome}
                  </p>
                </div>
              </div>

              {/* Technologies utilized */}
              <div className="border-t border-border-color/30 pt-4 mt-auto">
                <span className="text-[9px] font-mono text-muted-fg uppercase tracking-wider block mb-2">
                  Technologies Deployed:
                </span>
                <div className="flex flex-wrap gap-1">
                  {hack.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded bg-muted-bg text-muted-fg text-[9px] font-mono border border-border-color/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
