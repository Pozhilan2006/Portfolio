"use client";

import React, { useState } from "react";
import { skillCategories } from "@/data/portfolioData";
import { Cpu, Layout, Server, Database, BrainCircuit, Wrench, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";

const categoryIcons: { [key: string]: any } = {
  "Languages": Cpu,
  "Frontend": Layout,
  "Backend": Server,
  "Database & Cloud": Database,
  "AI / ML": BrainCircuit,
  "Tools & DevOps": Wrench
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(skillCategories[0].category);

  const activeCategory = skillCategories.find((cat) => cat.category === selectedCategory) || skillCategories[0];
  const ActiveIcon = categoryIcons[activeCategory.category] || Cpu;

  return (
    <section id="skills" className="py-20 bg-bg/50 border-y border-border-color relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Skill Telemetry
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Capabilities Inventory
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            Quantitative assessment of core languages, cognitive AI pipelines, full-stack stacks, and system tools based on execution and deployment hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Category List */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0">
            {skillCategories.map((cat) => {
              const Icon = categoryIcons[cat.category] || Cpu;
              const isActive = selectedCategory === cat.category;
              return (
                <button
                  key={cat.category}
                  onClick={() => setSelectedCategory(cat.category)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-mono text-left tracking-wide transition-all cursor-pointer whitespace-nowrap lg:w-full border ${
                    isActive
                      ? "bg-primary/10 text-primary border-primary/20 shadow-sm"
                      : "bg-transparent text-muted-fg border-transparent hover:text-fg hover:bg-card-bg/20"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-fg"}`} />
                  {cat.category}
                </button>
              );
            })}
          </div>

          {/* Telemetry dashboard */}
          <div className="lg:col-span-8 glass-panel rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border-color pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                  <ActiveIcon className="h-4.5 w-4.5" />
                </div>
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-fg">
                  SYSTEM::{activeCategory.category.toUpperCase().replace("& ", "")}
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted-fg flex items-center gap-1.5">
                <BarChart2 className="h-3.5 w-3.5 text-primary" /> Metrics: Self-Assessment
              </span>
            </div>

            {/* Skill list with animations */}
            <div className="flex flex-col gap-6">
              {activeCategory.skills.map((skill, idx) => (
                <div key={skill.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-sm font-semibold text-fg flex items-center gap-2">
                      <span className="text-[10px] font-mono text-code-green">0{idx + 1}.</span>
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-code-green">{skill.proficiency}%</span>
                  </div>
                  
                  {/* Gauge Tracker Bar */}
                  <div className="h-2 w-full rounded-full bg-muted-bg/50 overflow-hidden border border-border-color/30">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full relative"
                    >
                      {/* Interactive glow head */}
                      <span className="absolute right-0 top-0 bottom-0 w-1.5 bg-white/40 shadow-[0_0_8px_#3b82f6]" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            {/* Console Log Sub-panel */}
            <div className="mt-8 border-t border-border-color pt-6">
              <div className="rounded bg-black/40 p-4 border border-border-color/30 font-mono text-[10px] text-muted-fg flex flex-col gap-1">
                <p className="text-code-green font-bold">{`> sys.check_capabilities("${activeCategory.category.toLowerCase()}")`}</p>
                <p className="text-code-green/70">{`[OK] Systems initialized. All components functional.`}</p>
                <p>{`[INFO] Target environment profile matches modern European enterprise standards.`}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
