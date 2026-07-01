"use client";

import React, { useState } from "react";
import Link from "next/link";
import { blogPosts } from "@/data/portfolioData";
import { Search, Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory ? post.category === selectedCategory : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen pt-28 pb-16 bg-bg relative">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="border-b border-border-color pb-8 mb-8">
          <span className="text-xs font-mono text-primary tracking-widest uppercase block mb-3">
            // Developer Log
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg mb-4">
            Technical Research
          </h1>
          <p className="text-base text-muted-fg max-w-2xl leading-relaxed">
            In-depth guides, code walkthroughs, and architectural writeups exploring AI pipelines, smart contracts simulations, and frontend performance optimizations.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 border-b border-border-color/30 pb-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer border ${
                selectedCategory === null
                  ? "bg-primary/10 text-primary border-primary/20"
                  : "bg-transparent text-muted-fg border-transparent hover:text-fg hover:bg-card-bg/20"
              }`}
            >
              All Logs
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono tracking-wider transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-primary/10 text-primary border-primary/20"
                    : "bg-transparent text-muted-fg border-transparent hover:text-fg hover:bg-card-bg/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-fg" />
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full pl-9 pr-4 rounded-lg border border-border-color bg-card-bg/50 text-xs text-fg focus:border-primary focus:outline-none transition-all placeholder:text-neutral-600"
            />
          </div>
        </div>

        {/* Blog Posts Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, idx) => (
              <motion.article
                layout
                key={post.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-panel rounded-xl p-6 flex flex-col justify-between hover:border-primary/20 transition-all group"
              >
                <div>
                  {/* Category and Read time */}
                  <div className="flex items-center justify-between mb-4 text-[10px] font-mono text-muted-fg">
                    <span className="text-primary tracking-widest uppercase">
                      // {post.category.toUpperCase()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title & Excerpt */}
                  <h2 className="text-base font-bold text-fg group-hover:text-primary transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-xs text-muted-fg line-clamp-3 mb-6 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer details */}
                <div className="flex items-center justify-between border-t border-border-color/30 pt-4 mt-auto">
                  <span className="flex items-center gap-1 text-[10px] font-mono text-muted-fg">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-xs font-mono text-primary hover:text-primary-hover gap-1 group"
                  >
                    Read Entry
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}

            {filteredPosts.length === 0 && (
              <div className="col-span-full py-16 text-center glass-panel rounded-xl flex flex-col items-center justify-center gap-3">
                <BookOpen className="h-8 w-8 text-neutral-600 animate-pulse" />
                <p className="text-xs font-mono text-muted-fg">
                  No records match the active search criteria.
                </p>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
