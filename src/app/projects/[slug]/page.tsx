import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolioData";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  ShieldAlert,
  Cpu,
  Award,
  FileText,
  Download,
  BookOpen,
  Calendar,
  Hash,
  CheckCircle2,
  Globe,
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectCaseStudy({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const paper = project.researchPaper;

  return (
    <div className="min-h-screen pt-28 pb-16 bg-bg relative">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-muted-fg hover:text-fg mb-8 group transition-colors"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          BACK TO HUB
        </Link>

        {/* Case Study Header */}
        <div className="border-b border-border-color pb-8 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-mono text-code-green tracking-widest uppercase">
              // CASE STUDY :: {project.category.toUpperCase()}
            </span>
            {paper && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-code-green/10 border border-code-green/25 text-code-green text-[10px] font-mono font-bold tracking-widest uppercase">
                <CheckCircle2 className="h-3 w-3" />
                Published Research
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-fg leading-relaxed">
            {project.subtitle}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center px-5 rounded-lg bg-primary text-xs font-mono font-medium text-bg hover:bg-primary-hover transition-colors gap-2 shadow-sm"
            >
              <Github className="h-4 w-4" />
              Source Code
            </a>
            {paper && (
              <>
                <a
                  href={paper.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center px-5 rounded-lg border border-code-green/30 bg-code-green/5 text-xs font-mono font-medium text-code-green hover:bg-code-green/10 transition-all gap-2"
                >
                  <FileText className="h-4 w-4" />
                  View Publication
                </a>
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center px-5 rounded-lg border border-border-color bg-card-bg/30 text-xs font-mono font-medium text-fg hover:bg-card-bg hover:border-primary/20 transition-all gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
              </>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center px-5 rounded-lg border border-border-color bg-card-bg/30 text-xs font-mono font-medium text-fg hover:bg-card-bg hover:border-primary/20 transition-all gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Live Deployment
              </a>
            )}
          </div>
        </div>

        {/* Structured Sections */}
        <div className="space-y-8">

          {/* ── Research Publication Card (only for VETRIX / projects with paper) ── */}
          {paper && (
            <div className="rounded-xl border border-code-green/25 bg-code-green/5 overflow-hidden">
              {/* Card header bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-code-green/20 bg-code-green/8">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-code-green shrink-0" />
                  <span className="font-mono text-xs font-bold tracking-widest text-code-green uppercase">
                    // Research Publication
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-code-green/15 border border-code-green/30 text-code-green text-[9px] font-mono font-bold tracking-widest uppercase">
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    Published
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-card-bg border border-border-color/40 text-muted-fg text-[9px] font-mono tracking-widest uppercase">
                    <Globe className="h-2.5 w-2.5" />
                    Open Access
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-card-bg border border-border-color/40 text-muted-fg text-[9px] font-mono tracking-widest uppercase">
                    <Hash className="h-2.5 w-2.5" />
                    DOI Registered
                  </span>
                </div>
              </div>

              {/* Paper body */}
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                {/* Title */}
                <div>
                  <p className="text-[10px] font-mono text-code-green uppercase tracking-widest mb-2">
                    Paper Title
                  </p>
                  <h2 className="text-base sm:text-lg font-bold text-fg leading-snug">
                    {paper.title}
                  </h2>
                </div>

                {/* Metadata grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: "Publication", value: paper.publication, icon: Globe },
                    { label: "Year", value: String(paper.year), icon: Calendar },
                    { label: "Date", value: paper.date, icon: Calendar },
                    { label: "Research Type", value: paper.type, icon: Cpu },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <span className="text-[9px] font-mono text-muted-fg uppercase tracking-widest">
                        {label}
                      </span>
                      <span className="text-xs font-mono font-semibold text-fg flex items-center gap-1">
                        <Icon className="h-3 w-3 text-code-green shrink-0" />
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* DOI chip */}
                <a
                  href={paper.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg border border-code-green/25 bg-code-green/10 text-code-green font-mono text-[10px] font-bold hover:bg-code-green/20 transition-colors group"
                >
                  <Hash className="h-3 w-3" />
                  DOI: {paper.doi}
                  <ExternalLink className="h-2.5 w-2.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </a>

                {/* Abstract */}
                <div className="border-t border-code-green/15 pt-5">
                  <p className="text-[10px] font-mono text-code-green uppercase tracking-widest mb-2">
                    Abstract
                  </p>
                  <p className="text-sm text-muted-fg leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 border-t border-code-green/15 pt-5">
                  <a
                    href={paper.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center px-5 rounded-lg bg-code-green text-xs font-mono font-bold text-bg hover:opacity-90 transition-all gap-2 shadow-sm"
                  >
                    <FileText className="h-4 w-4" />
                    View Publication
                  </a>
                  <a
                    href={paper.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center px-5 rounded-lg border border-code-green/30 bg-transparent text-xs font-mono font-medium text-code-green hover:bg-code-green/10 transition-all gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Core Description */}
          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <h2 className="font-mono text-sm text-code-green mb-3">// Abstract &amp; Intent</h2>
            <p className="text-sm sm:text-base text-muted-fg leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Problem & Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-xl p-6 sm:p-8 border-l-2 border-l-rose-500/50">
              <h3 className="font-mono text-sm text-rose-400 mb-3 flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-rose-400" />
                // The Problem
              </h3>
              <p className="text-xs sm:text-sm text-muted-fg leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 sm:p-8 border-l-2 border-l-code-green/50">
              <h3 className="font-mono text-sm text-code-green mb-3 flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-code-green" />
                // The Solution
              </h3>
              <p className="text-xs sm:text-sm text-muted-fg leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <h2 className="font-mono text-sm text-code-green mb-4">// System Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-primary/5 text-primary text-xs font-mono border border-primary/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Architecture Pipeline */}
          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <h2 className="font-mono text-sm text-code-green mb-4">// Architecture &amp; Process Flow</h2>
            <div className="space-y-4">
              {project.architecture.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-fg mb-1">
                      {step.split(":")[0]}
                    </h4>
                    {step.split(":")[1] && (
                      <p className="text-xs sm:text-sm text-muted-fg leading-relaxed">
                        {step.split(":")[1].trim()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Project Timeline (shown when paper exists) */}
          {paper && (
            <div className="glass-panel rounded-xl p-6 sm:p-8">
              <h2 className="font-mono text-sm text-code-green mb-6">// Project Timeline</h2>
              <div className="relative border-l border-border-color/60 pl-6 ml-2 flex flex-col gap-8">
                {/* Dev milestone */}
                <div className="relative">
                  <div className="absolute h-3 w-3 rounded-full border-2 border-primary bg-bg -left-[25px] top-1" />
                  <p className="text-[10px] font-mono text-code-green uppercase tracking-widest mb-0.5">Development Phase</p>
                  <h4 className="text-sm font-bold text-fg">System Built &amp; Tested</h4>
                  <p className="text-xs text-muted-fg mt-1 leading-relaxed">
                    Conversational Web3 assistant implemented with LLM intent parsing, MetaMask integration, and FastAPI backend.
                  </p>
                </div>
                {/* Research milestone */}
                <div className="relative">
                  <div className="absolute h-3 w-3 rounded-full border-2 border-code-green bg-bg -left-[25px] top-1" />
                  <p className="text-[10px] font-mono text-code-green uppercase tracking-widest mb-0.5">Research Published — {paper.date}</p>
                  <h4 className="text-sm font-bold text-fg">Published on {paper.publication}</h4>
                  <p className="text-xs text-muted-fg mt-1 leading-relaxed">
                    Peer-reviewed research paper published on Zenodo with a registered DOI ({paper.doi}).
                    Open access under Creative Commons licensing.
                  </p>
                  <a
                    href={paper.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 text-[10px] font-mono text-code-green hover:underline"
                  >
                    <ExternalLink className="h-2.5 w-2.5" />
                    {paper.doi}
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Challenges & Blockers */}
          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <h2 className="font-mono text-sm text-code-green mb-4">// Technical Obstacles &amp; Solutions</h2>
            <div className="space-y-4">
              {project.challenges.map((challenge, idx) => (
                <div key={idx} className="flex gap-3 items-start text-xs sm:text-sm text-muted-fg leading-relaxed">
                  <span className="text-code-green font-mono font-bold mt-0.5 shrink-0">{`[OBSTACLE_0${idx + 1}]`}</span>
                  <span>{challenge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quantifiable Results */}
          <div className="glass-panel rounded-xl p-6 sm:p-8 border-l-2 border-l-code-green/40 bg-code-green/5">
            <h2 className="font-mono text-sm text-code-green mb-4 flex items-center gap-1.5">
              <Award className="h-4 w-4 text-code-green" />
              // Quantifiable Results
            </h2>
            <ul className="space-y-3">
              {project.results.map((result, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-fg leading-relaxed flex gap-2">
                  <span className="text-code-green font-bold mt-0.5">•</span>
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export const dynamicParams = false;
export const revalidate = false;
