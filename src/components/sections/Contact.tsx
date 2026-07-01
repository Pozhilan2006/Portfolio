"use client";

import React, { useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle, AlertCircle, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("loading");
    
    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 bg-bg/50 border-t border-border-color relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono tracking-widest text-code-green uppercase">
              // Direct Line
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mt-2 text-fg">
              Initialize Connection
            </h2>
          </div>
          <p className="text-xs font-mono text-muted-fg max-w-sm">
            Reach out via the form, verify operational credentials, or trigger an email handshake to schedule a call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="glass-panel rounded-xl p-6">
              <h3 className="font-mono text-xs font-bold tracking-widest text-code-green uppercase mb-4">
                // System Endpoints
              </h3>

              <div className="flex flex-col gap-4">
                {/* Email */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border-color/30 hover:border-primary/20 bg-card-bg/20 hover:bg-card-bg transition-all group"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-muted-fg">EMAIL</span>
                    <span className="text-xs font-semibold text-fg break-all">{personalInfo.email}</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-border-color/30 hover:border-primary/20 bg-card-bg/20 hover:bg-card-bg transition-all group"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-muted-fg">LINKEDIN</span>
                    <span className="text-xs font-semibold text-fg">in/pozhilan-a-41a781346</span>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-border-color/30 hover:border-primary/20 bg-card-bg/20 hover:bg-card-bg transition-all group"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                    <Github className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-muted-fg">GITHUB</span>
                    <span className="text-xs font-semibold text-fg">github/Pozhilan2006</span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 p-3 rounded-lg border border-border-color/30 bg-card-bg/20">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted-bg text-muted-fg border border-border-color/20">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono text-muted-fg">GEOLOCATION</span>
                    <span className="text-xs font-semibold text-fg">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Callout Card */}
            <div className="glass-panel rounded-xl p-6 border-l-2 border-l-primary">
              <h4 className="text-sm font-bold text-fg mb-1">Looking for a PDF copy?</h4>
              <p className="text-xs text-muted-fg leading-relaxed mb-4">
                Download the complete professional resume optimized for parsing systems.
              </p>
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary text-xs font-mono font-medium text-bg hover:bg-primary-hover transition-colors gap-2 shadow-sm"
              >
                <FileText className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Form Content Area */}
          <div className="lg:col-span-8 glass-panel rounded-xl p-6 sm:p-8">
            <h3 className="font-mono text-xs font-bold tracking-widest text-code-green uppercase mb-6">
              // Send Encrypted Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="font-mono text-[10px] text-muted-fg uppercase">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status === "loading" || status === "success"}
                    placeholder="Jane Doe"
                    className="h-10 px-3.5 rounded border border-border-color bg-card-bg/50 text-xs text-fg focus:border-primary focus:outline-none transition-all placeholder:text-neutral-600 disabled:opacity-50"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="font-mono text-[10px] text-muted-fg uppercase">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === "loading" || status === "success"}
                    placeholder="jane@company.com"
                    className="h-10 px-3.5 rounded border border-border-color bg-card-bg/50 text-xs text-fg focus:border-primary focus:outline-none transition-all placeholder:text-neutral-600 disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="font-mono text-[10px] text-muted-fg uppercase">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={status === "loading" || status === "success"}
                  placeholder="Opportunity / Collaboration Inquiry"
                  className="h-10 px-3.5 rounded border border-border-color bg-card-bg/50 text-xs text-fg focus:border-primary focus:outline-none transition-all placeholder:text-neutral-600 disabled:opacity-50"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="font-mono text-[10px] text-muted-fg uppercase">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === "loading" || status === "success"}
                  placeholder="Hello Pozhilan, I would like to discuss..."
                  className="p-3.5 rounded border border-border-color bg-card-bg/50 text-xs text-fg focus:border-primary focus:outline-none transition-all placeholder:text-neutral-600 resize-none disabled:opacity-50"
                />
              </div>

              {/* Status Alert Panels */}
              {status === "success" && (
                <div className="flex items-center gap-3 p-4 rounded bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
                  <CheckCircle className="h-5 w-5 shrink-0" />
                  <span>Message dispatched successfully. Connection initialized.</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-3 p-4 rounded bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>Submission failure. Please verify connection credentials and retry.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="inline-flex h-11 w-full sm:w-auto items-center justify-center px-6 rounded bg-primary text-xs font-mono font-medium text-bg hover:bg-primary-hover disabled:opacity-50 disabled:hover:bg-primary transition-all gap-2 cursor-pointer"
              >
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 border border-current/20 border-t-current rounded-full animate-spin" />
                    Dispatching...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
