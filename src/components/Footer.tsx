"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolioData";
import { Github, Linkedin, Mail, ArrowUp, Cpu } from "lucide-react";

export default function Footer() {
  const [ping, setPing] = useState("12ms");

  useEffect(() => {
    // Generate a realistic latency simulation for an "engineered" feel
    const interval = setInterval(() => {
      const ms = Math.floor(Math.random() * 8) + 8;
      setPing(`${ms}ms`);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border-color bg-card-bg/30 py-12 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Brand and build metadata */}
          <div className="flex flex-col gap-2 items-center md:items-start">
            <span className="font-mono text-xs font-bold tracking-widest uppercase text-muted-fg">
              SYSTEM ARCHITECTURE
            </span>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-fg">
              <Cpu className="h-3.5 w-3.5 text-primary" />
              <span>Next.js 15 • Tailwind v4 • TS</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-fg">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>API Gateway: Online</span>
              <span className="text-neutral-700">•</span>
              <span className="text-code-green">Ping: {ping}</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <Link
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-color bg-card-bg/50 hover:bg-card-bg hover:text-primary transition-all text-muted-fg"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </Link>
            <Link
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-color bg-card-bg/50 hover:bg-card-bg hover:text-primary transition-all text-muted-fg"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
            <Link
              href={`mailto:${personalInfo.email}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-color bg-card-bg/50 hover:bg-card-bg hover:text-primary transition-all text-muted-fg"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </Link>
          </div>

          {/* Copyright and back-to-top */}
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-end gap-4">
            <p className="text-xs font-mono text-muted-fg text-center md:text-right">
              © {new Date().getFullYear()} Pozhilan A. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-color bg-card-bg/50 hover:bg-card-bg hover:text-primary transition-all text-muted-fg cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
