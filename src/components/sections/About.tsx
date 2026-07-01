"use client";

import React, { useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { BookOpen, GraduationCap, Target, Award, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function About() {
  const [activeTab, setActiveTab] = useState<"bio" | "strengths" | "timeline">("bio");

  const tabs = [
    { id: "bio", label: "01 // Biography", icon: BookOpen },
    { id: "strengths", label: "02 // Core Strengths", icon: Award },
    { id: "timeline", label: "03 // Career & Education", icon: GraduationCap }
  ];

  return (
    <section id="about" className="py-20 bg-bg relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Professional Profile
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Practical Software Engineering
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            Designing backend APIs, data scraping scripts, and web interfaces built through hands-on project practice.
          </p>
        </div>

        {/* Tab Selector Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Menu */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0 border-b lg:border-b-0 border-border-color">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-mono tracking-wider text-left transition-all cursor-pointer whitespace-nowrap lg:w-full border ${
                    isActive
                      ? "bg-primary/10 text-primary border-primary/20 shadow-sm"
                      : "bg-transparent text-muted-fg border-transparent hover:text-fg hover:bg-card-bg/30"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-fg"}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content Area */}
          <div className="lg:col-span-8 glass-panel rounded-xl p-6 sm:p-8 min-h-[380px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {activeTab === "bio" && (
                <motion.div
                  key="bio"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="flex-1">
                      <h3 className="font-mono text-sm text-code-green mb-2">// Mission Briefing</h3>
                      <p className="text-sm text-muted-fg leading-relaxed">{personalInfo.bio}</p>
                    </div>
                    <div className="shrink-0 mx-auto md:mx-0">
                      <div className="relative h-32 w-32 rounded-xl overflow-hidden border border-border-color bg-card-bg/50 p-1 group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-primary/10 rounded-xl" />
                        <div className="h-full w-full rounded-lg overflow-hidden relative">
                          <img
                            src="/profile.jpg"
                            alt="Pozhilan A"
                            className="object-cover h-full w-full group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-border-color pt-6">
                    <h3 className="font-mono text-sm text-code-green mb-3 flex items-center gap-2">
                      <Target className="h-4 w-4" /> // Career Goals
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {personalInfo.goals.map((goal, idx) => (
                        <li key={idx} className="flex gap-2 items-start text-xs text-muted-fg leading-relaxed">
                          <span className="text-primary font-mono font-bold mt-0.5">{`0${idx + 1}.`}</span>
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === "strengths" && (
                <motion.div
                  key="strengths"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                  {personalInfo.strengths.map((strength, idx) => (
                    <div
                      key={idx}
                      className="border border-border-color bg-card-bg/20 rounded-lg p-5 hover:border-primary/20 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="font-mono text-[10px] text-code-green block mb-2">{`// STRENGTH_0${idx + 1}`}</span>
                        <h4 className="text-sm font-semibold mb-2 text-fg">{strength.title}</h4>
                        <p className="text-xs text-muted-fg leading-relaxed">{strength.desc}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "timeline" && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* Education details */}
                  <div>
                    <h3 className="font-mono text-sm text-code-green mb-4">// Formal Education</h3>
                    {personalInfo.education.map((edu, idx) => (
                      <div key={idx} className="border-l-2 border-primary/20 pl-4 ml-1 mb-6 relative">
                        <div className="absolute h-3 w-3 bg-primary rounded-full -left-[7px] top-1.5" />
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                          <h4 className="text-sm font-bold text-fg">{edu.degree}</h4>
                          <span className="text-xs font-mono text-primary">{edu.period}</span>
                        </div>
                        <p className="text-xs font-semibold text-muted-fg mb-2">{edu.institution}</p>
                        <p className="text-xs text-muted-fg leading-relaxed">{edu.details}</p>
                      </div>
                    ))}
                  </div>

                  {/* Operational stats */}
                  <div className="border-t border-border-color pt-6 flex flex-wrap gap-6 items-center">
                    <div className="flex flex-col">
                      <span className="text-2xl font-mono font-bold text-fg">2+</span>
                      <span className="text-[10px] font-mono text-muted-fg uppercase tracking-wider">Years Building Projects</span>
                    </div>
                    <div className="h-8 w-px bg-border-color" />
                    <div className="flex flex-col">
                      <span className="text-2xl font-mono font-bold text-fg">10+</span>
                      <span className="text-[10px] font-mono text-muted-fg uppercase tracking-wider">Software Projects</span>
                    </div>
                    <div className="h-8 w-px bg-border-color" />
                    <div className="flex flex-col">
                      <span className="text-2xl font-mono font-bold text-fg">9+</span>
                      <span className="text-[10px] font-mono text-muted-fg uppercase tracking-wider">Hackathons Participated</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
