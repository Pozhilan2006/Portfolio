"use client";

import React, { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/portfolioData";
import { ArrowRight, Github, ExternalLink, Code, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "featured" | "ai" | "blockchain" | "fullstack" | "ml" | "web">("all");
  const [featuredMap, setFeaturedMap] = useState<Record<string, {
    stars: number;
    language: string;
    lastUpdated: string;
    status: string;
  }>>({});

  React.useEffect(() => {
    fetch("/api/github")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.featuredMap) {
          setFeaturedMap(data.featuredMap);
        }
      })
      .catch(() => {});
  }, []);

  const allowedSlugs = ["vetrix","worldofbooks-explorer","echoscribe","vectorshift-assessment","medical-assistant-llm","transport-record-maintenance-app","flash-loan-attack-detector","forest-fire-detector"];
  const filteredProjects = projects
    .filter((project) => allowedSlugs.includes(project.slug))
    .filter((project) => {
      if (filter === "featured") return project.featured;
      if (filter === "ai") return project.category.includes("AI & LLM");
      if (filter === "blockchain") return project.category.includes("Blockchain");
      if (filter === "fullstack") return project.category.includes("Full Stack");
      if (filter === "ml") return project.category.includes("Machine Learning");
      if (filter === "web") return project.category.includes("Web Engineering");
      return true;
    })
    .sort((a, b) => {
      if (a.slug === "vetrix") return -1;
      if (b.slug === "vetrix") return 1;
      return 0;
    });

  const categories = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    { id: "ai", label: "AI & LLM" },
    { id: "blockchain", label: "Blockchain" },
    { id: "fullstack", label: "Full Stack" },
    { id: "ml", label: "Machine Learning" },
    { id: "web", label: "Web Engineering" }
  ];

  return (
    <section id="projects" className="py-20 bg-bg/50 border-y border-border-color relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Engineering Catalog
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Featured Implementations
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            Detailed case studies covering full-stack systems, Python automation scripts, and machine learning models.
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-border-color pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer border ${
                filter === cat.id
                  ? "bg-primary/10 text-primary border-primary/20"
                  : "bg-transparent text-muted-fg border-transparent hover:text-fg hover:bg-card-bg/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const repoName = project.github.split("/").pop()?.toLowerCase() || "";
              const githubInfo = featuredMap[repoName];

              return (
                <motion.div
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-panel rounded-xl p-6 flex flex-col justify-between h-full hover:-translate-y-1 relative overflow-hidden"
                >
                  {/* Published paper badge – top-right corner */}
                  {project.researchPaper && (
                     <a
                       href={project.researchPaper.doiUrl}
                       target="_blank"
                       rel="noopener noreferrer"
                       onClick={(e) => e.stopPropagation()}
                       className="absolute top-0 right-0 flex items-center gap-1 bg-code-green/10 border-l border-b border-code-green/25 px-2.5 py-1 rounded-bl-lg font-mono text-[8px] text-code-green hover:bg-code-green/20 transition-colors z-10"
                       title="View Published Research Paper"
                     >
                       <span>📄</span>
                       <span className="uppercase tracking-widest font-bold">Published</span>
                     </a>
                   )}
                   {project.slug === "vetrix" && (
                     <div className="absolute top-0 left-0 flex flex-col gap-1 p-1 bg-primary/10 border border-primary/20 rounded-br-lg font-mono text-[9px] text-primary">
                       <span>Featured Project</span>
                       <span>AI + Blockchain</span>
                     </div>
                   )}
                  <div>
                    {/* Category label */}
                    <span className="text-[10px] font-mono text-code-green tracking-widest uppercase block mb-2">
                      // {project.category.toUpperCase()}
                    </span>

                    {/* Title & subtitle */}
                    <h3 className="text-base font-bold text-fg mb-1">{project.title}</h3>
                    <p className="text-xs text-muted-fg line-clamp-2 mb-4 leading-relaxed">
                      {project.subtitle}
                    </p>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-1.5 py-0.5 rounded bg-muted-bg text-muted-fg text-[9px] font-mono border border-border-color/30"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="px-1.5 py-0.5 text-muted-fg text-[9px] font-mono">
                          +{project.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Live GitHub Telemetry Overlay */}
                    {githubInfo && (
                      <div className="flex items-center gap-2 mb-6 p-2 rounded bg-muted-bg/30 border border-border-color/20 font-mono text-[9px] text-muted-fg">
                        <span className="flex items-center gap-0.5" title="Stars">
                          <Star className="h-2.5 w-2.5 text-yellow-500/80" />
                          {githubInfo.stars}
                        </span>
                        <span>•</span>
                        <span className="text-primary font-bold">{githubInfo.language}</span>
                        <span>•</span>
                        <span className="truncate font-mono">Commit: {githubInfo.lastUpdated}</span>
                        <span className="ml-auto px-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[7px] uppercase tracking-widest font-bold">
                          {githubInfo.status}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between border-t border-border-color/30 pt-4 mt-auto">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center text-xs font-mono text-primary hover:text-primary-hover gap-1 group"
                    >
                      View Case Study
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-color bg-card-bg/40 text-muted-fg hover:text-fg transition-all"
                        aria-label="GitHub Repository"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-color bg-card-bg/40 text-muted-fg hover:text-fg transition-all"
                          aria-label="Live Demo"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
