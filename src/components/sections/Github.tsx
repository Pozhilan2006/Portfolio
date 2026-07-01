"use client";

import React, { useState, useEffect } from "react";
import { 
  GitFork, 
  Star, 
  GitPullRequest, 
  Database, 
  Terminal, 
  Activity, 
  Code2, 
  ExternalLink, 
  RefreshCw,

  CalendarDays,
  Globe,
  Github as GithubIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GithubData } from "@/lib/github";

// Mapped programming language colors for UI consistency
const getLanguageColor = (name: string) => {
  const colors: Record<string, string> = {
    TypeScript: "#3178C6",
    JavaScript: "#F1E05A",
    Python: "#3572A5",
    Go: "#00ADD8",
    Rust: "#dea584",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Vue: "#41B883",
    Java: "#b07219"
  };
  return colors[name] || "#7c3aed";
};

// Generates fallback descriptions based on repository name & language to avoid empty descriptions
function getFallbackDescription(name: string, language: string) {
  const cleanName = name
    .replace(/[-_]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, c => c.toUpperCase());
  return `Software engineering codebase for ${cleanName}, engineered with ${language || "modern technologies"} and clean architecture principles.`;
}

export default function Github() {
  const [data, setData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);

  const fetchTelemetry = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/github");
      if (!res.ok) throw new Error("Could not initialize connection with API endpoint.");
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || "Failed to parse API metadata.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
  }, []);

  // Past 140 days (exactly 20 weeks) fits the compact grid layout perfectly
  const slicedContributions = data?.contributions ? data.contributions.slice(-140) : [];

  // Generate month label positions based on 7-day columns
  const getMonthLabels = () => {
    const months: { label: string; index: number }[] = [];
    let prevMonth = "";
    for (let i = 0; i < slicedContributions.length; i += 7) {
      const day = slicedContributions[i];
      if (!day) continue;
      const dateObj = new Date(day.date);
      const monthName = dateObj.toLocaleString("en-US", { month: "short" });
      if (monthName !== prevMonth) {
        months.push({ label: monthName, index: i / 7 });
        prevMonth = monthName;
      }
    }
    return months;
  };

  const monthLabels = getMonthLabels();

  const highlights = [
    { 
      label: "Public Repositories", 
      value: data?.stats?.totalRepos || 36, 
      desc: "Active public code repositories hosting system tools, APIs, and frontends." 
    },
    { 
      label: "Main Technologies", 
      value: "5+ Core Stacks", 
      desc: "Python, TypeScript, React, Next.js, and FastAPI deployed in production environments." 
    },
    { 
      label: "Cognitive AI Systems", 
      value: "3+ Core Engines", 
      desc: "Retrieval-Augmented Generation (RAG) pipelines, neural nets, and agentic integrations." 
    },
    { 
      label: "Full Stack Deployments", 
      value: "Production-Ready", 
      desc: "Next.js applications optimized for sub-second speeds, SEO indexing, and WCAG accessibility." 
    },
    { 
      label: "Blockchain Automation", 
      value: "AI + Web3 Nodes", 
      desc: "Decentralized transaction simulations, telemetry tracking, and automated wallet engines." 
    },
    { 
      label: "RESTful API Controllers", 
      value: "Scalable Routers", 
      desc: "Robust endpoints engineered with server-side caching, rate limiting, and response compression." 
    }
  ];

  const sidebarStats = data ? [
    { label: "Total Stars Recieved", value: data.stats.totalStars, icon: Star },
    { label: "Codebase Forks", value: data.stats.totalForks, icon: GitFork },
    { label: "Pull Requests Filed", value: data.stats.totalPRs, icon: GitPullRequest },
    { label: "Commits Recorded", value: data.stats.totalCommits, icon: Terminal }
  ] : [];

  return (
    <section id="github" className="py-20 bg-bg relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-code-green animate-pulse" />
              // Live Git Telemetry
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              GitHub Infrastructure
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={fetchTelemetry}
              disabled={loading}
              className="p-2 rounded border border-border-color bg-card-bg/30 text-muted-fg hover:text-fg hover:border-primary/20 transition-all cursor-pointer disabled:opacity-40"
              title="Sync telemetry cache"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-primary" : ""}`} />
            </button>
            <p className="text-xs font-mono text-muted-fg max-w-sm hidden sm:block">
              Real-time analytics and repository parameters fetched dynamically from the public API, revalidating every three hours.
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            /* Skeleton Loader */
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-8 space-y-6">
                <div className="glass-panel rounded-xl p-8 h-[240px] animate-pulse" />
                <div className="glass-panel rounded-xl p-8 h-[360px] animate-pulse" />
              </div>
              <div className="lg:col-span-4 space-y-6">
                <div className="glass-panel rounded-xl p-6 h-[180px] animate-pulse" />
                <div className="glass-panel rounded-xl p-6 h-[220px] animate-pulse" />
              </div>
            </motion.div>
          ) : error ? (
            /* Error Fallback */
            <motion.div 
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-panel rounded-xl p-8 text-center max-w-xl mx-auto flex flex-col items-center gap-4"
            >
              <Terminal className="h-12 w-12 text-rose-500 animate-pulse" />
              <h3 className="font-mono text-sm font-semibold text-fg">CONNECTION_TIMEOUT</h3>
              <p className="text-xs text-muted-fg leading-relaxed">
                Could not connect to the remote GitHub telemetry endpoint. The API rate limit might be temporarily exhausted.
              </p>
              <button 
                onClick={fetchTelemetry}
                className="inline-flex h-9 items-center justify-center px-4 rounded bg-primary text-xs font-mono font-medium text-bg hover:bg-primary-hover transition-colors gap-2 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry connection
              </button>
            </motion.div>
          ) : data ? (
            /* Main Content Container */
            <div className="flex flex-col gap-8">
              <motion.div 
                key="content"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left Column - Contributions & Engineering Highlights */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                  {/* High Contrast Contribution Graph Panel */}
                  <div className="glass-panel rounded-xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-32 w-32 bg-primary/5 rounded-bl-full pointer-events-none blur-xl" />
                    
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border-color pb-4 mb-6 gap-2">
                        <span className="font-mono text-xs font-bold tracking-widest uppercase text-fg flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-code-green" />
                          GITHUB::CONTRIBUTION_CALENDAR
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-code-green/10 border border-code-green/20 text-code-green">
                            {data.stats.totalCommits} Contributions
                          </span>
                          <span className="font-mono text-[10px] text-muted-fg">
                            {data.profile.username} • Live Telemetry
                          </span>
                        </div>
                      </div>

                      {/* Scrollable Graph Area */}
                      <div className="overflow-x-auto pb-4 pt-2">
                        <div className="min-w-[620px] flex flex-col gap-1.5 select-none">
                          
                          {/* Month Labels */}
                          <div className="flex h-5 relative pl-7 text-[9px] font-mono text-muted-fg">
                            {monthLabels.map((m, idx) => (
                              <span 
                                key={idx} 
                                className="absolute transition-colors duration-300"
                                style={{ left: `${(m.index * 13) + 28}px` }}
                              >
                                {m.label}
                              </span>
                            ))}
                          </div>
                          
                          {/* Day Labels and Grid Container */}
                          <div className="flex gap-2 items-start">
                            {/* Day Labels Column */}
                            <div className="flex flex-col justify-between text-[8px] font-mono text-muted-fg h-[84px] py-1 select-none pr-1">
                              <span>Mon</span>
                              <span>Wed</span>
                              <span>Fri</span>
                            </div>
                            
                            {/* Heatmap Grid */}
                            <div className="grid grid-flow-col grid-rows-7 gap-[3.5px] flex-1">
                              {slicedContributions.map((day, idx) => (
                                <div
                                  key={idx}
                                  onMouseEnter={() => setHoveredCell(idx)}
                                  onMouseLeave={() => setHoveredCell(null)}
                                  className={`h-[9.5px] w-[9.5px] rounded-[1.5px] cursor-pointer transition-all hover:scale-125 relative ${
                                    day.level === 0 ? "bg-contrib-0 border border-contrib-border/30" : 
                                    day.level === 1 ? "bg-contrib-1 border border-contrib-border/30" : 
                                    day.level === 2 ? "bg-contrib-2 border border-contrib-border/30" : 
                                    day.level === 3 ? "bg-contrib-3 border border-contrib-border/30" : 
                                    "bg-contrib-4 border border-contrib-border/30"
                                  }`}
                                >
                                  {/* Tooltip */}
                                  {hoveredCell === idx && (
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 bg-card border border-border-color text-[8px] font-mono text-fg px-1.5 py-0.5 rounded shadow-lg whitespace-nowrap pointer-events-none">
                                      {day.level === 0 ? "No" : day.level * 2} contributions on {day.date}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      </div>
                    </div>

                    {/* Contribution Calendar Legend Row */}
                    <div className="flex justify-between items-center text-[9px] font-mono text-muted-fg border-t border-border-color/30 pt-4 mt-2 px-1">
                      <span>140 Days Ago</span>
                      <div className="flex items-center gap-1.5">
                        <span>Less</span>
                        <div className="h-2.5 w-2.5 rounded-[1px] bg-contrib-0 border border-contrib-border/30" />
                        <div className="h-2.5 w-2.5 rounded-[1px] bg-contrib-1 border border-contrib-border/30" />
                        <div className="h-2.5 w-2.5 rounded-[1px] bg-contrib-2 border border-contrib-border/30" />
                        <div className="h-2.5 w-2.5 rounded-[1px] bg-contrib-3 border border-contrib-border/30" />
                        <div className="h-2.5 w-2.5 rounded-[1px] bg-contrib-4 border border-contrib-border/30" />
                        <span>More</span>
                      </div>
                      <span>Today</span>
                    </div>

                  </div>

                  {/* Replacement: Engineering Highlights (Option A) */}
                  <div className="glass-panel rounded-xl p-6 sm:p-8">
                    <h3 className="font-mono text-xs font-bold tracking-widest text-code-green uppercase mb-6 flex items-center gap-1.5">
                      <Code2 className="h-4 w-4" />
                      // ENGINEERING_CAPABILITY_HIGHLIGHTS
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {highlights.map((hl, idx) => (
                        <div 
                          key={idx} 
                          className="p-4 rounded border border-border-color bg-card-bg/40 flex flex-col justify-between hover:border-primary/20 transition-all group duration-200"
                        >
                          <div>
                            <span className="font-mono text-[9px] text-code-green block mb-1 uppercase tracking-wider">// System {String(idx + 1).padStart(2, '0')}</span>
                            <h4 className="text-sm font-bold text-fg group-hover:text-primary transition-colors">{hl.label}</h4>
                            <p className="text-[11px] text-muted-fg mt-2 leading-relaxed">{hl.desc}</p>
                          </div>
                          <span className="text-base font-mono font-extrabold text-fg mt-4 block border-t border-border-color/30 pt-2">{hl.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column - Languages Distribution & Dynamic Stats Widget */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  {/* Languages Share Widget */}
                  <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="font-mono text-xs font-bold tracking-widest text-code-green uppercase mb-5 flex items-center gap-1.5">
                        <Code2 className="h-4 w-4" />
                        // SYSTEM_LANGUAGE_DISTRIBUTION
                      </h3>
                      
                      {/* Segmented language progress bar */}
                      <div className="h-3 w-full bg-muted-bg rounded-full overflow-hidden flex mb-6 border border-border-color/10">
                        {data.languages.slice(0, 5).map((lang, lIdx) => (
                          <motion.div
                            key={lang.name}
                            initial={{ width: 0 }}
                            animate={{ width: `${lang.percentage}%` }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: lIdx * 0.05 }}
                            style={{ backgroundColor: getLanguageColor(lang.name) }}
                            className="h-full first:rounded-l-full last:rounded-r-full border-r border-background/25 last:border-0"
                            title={`${lang.name}: ${lang.percentage}%`}
                          />
                        ))}
                      </div>

                      {/* Grid representation underneath */}
                      <div className="grid grid-cols-2 gap-4">
                        {data.languages.slice(0, 6).map((lang) => (
                          <div key={lang.name} className="flex items-center gap-2">
                            <span 
                              className="h-2 w-2 rounded-full shrink-0" 
                              style={{ backgroundColor: getLanguageColor(lang.name) }}
                            />
                            <div className="flex flex-col">
                              <span className="text-[11px] font-mono font-semibold text-fg leading-none">{lang.name}</span>
                              <span className="text-[9px] font-mono text-muted-fg mt-1">{lang.percentage}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Profile Telemetry Stats Widget */}
                  <div className="glass-panel rounded-xl p-6">
                    <h3 className="font-mono text-xs font-bold tracking-widest text-code-green uppercase mb-5 flex items-center gap-1.5">
                      <Terminal className="h-4 w-4" />
                      // TELEMETRY_COUNTERS
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {sidebarStats.map((stat, sIdx) => {
                        const Icon = stat.icon;
                        return (
                          <div key={sIdx} className="flex flex-col gap-1 p-3 rounded border border-border-color/30 bg-card-bg/25">
                            <span className="text-[9px] font-mono text-muted-fg flex items-center gap-1.5">
                              <Icon className="h-3.5 w-3.5 text-primary" />
                              {stat.label.split(" ")[0]}
                            </span>
                            <span className="text-xl font-mono font-bold text-fg mt-1">
                              {stat.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
              </div>
  
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
