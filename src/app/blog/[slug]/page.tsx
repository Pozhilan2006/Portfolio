import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/portfolioData";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Built-in parser to convert simple Markdown structure into stylized JSX
function renderMarkdownContent(content: string) {
  const lines = content.split("\n");
  let inCodeBlock = false;
  let codeContent: string[] = [];
  let codeLanguage = "";

  const elements: React.JSX.Element[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Handle Code Blocks
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        // End of code block
        inCodeBlock = false;
        elements.push(
          <pre
            key={`code-${i}`}
            className="my-6 p-4 rounded-lg bg-black border border-border-color/30 font-mono text-xs overflow-x-auto text-emerald-400 shadow-inner"
          >
            {codeLanguage && (
              <span className="block text-[9px] text-muted-fg font-bold tracking-widest uppercase mb-2">
                {codeLanguage}
              </span>
            )}
            <code>{codeContent.join("\n")}</code>
          </pre>
        );
        codeContent = [];
        codeLanguage = "";
      } else {
        // Start of code block
        inCodeBlock = true;
        codeLanguage = line.replace("```", "").trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent.push(line);
      continue;
    }

    // Handle Headers
    if (line.startsWith("#### ")) {
      elements.push(
        <h4 key={i} className="text-base font-bold text-fg mt-6 mb-3 font-mono">
          {line.replace("#### ", "")}
        </h4>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="text-lg font-bold text-primary mt-8 mb-4 border-b border-border-color pb-2">
          {line.replace("### ", "")}
        </h3>
      );
      continue;
    }

    // Handle Unordered Lists
    if (line.trim().startsWith("- ")) {
      elements.push(
        <ul key={i} className="list-disc pl-5 my-2 space-y-1">
          <li className="text-sm text-muted-fg leading-relaxed">
            {line.trim().replace("- ", "")}
          </li>
        </ul>
      );
      continue;
    }

    // Handle Numbered List Elements
    if (/^\d+\.\s/.test(line.trim())) {
      elements.push(
        <ol key={i} className="list-decimal pl-5 my-2">
          <li className="text-sm text-muted-fg leading-relaxed">
            {line.trim().replace(/^\d+\.\s/, "")}
          </li>
        </ol>
      );
      continue;
    }

    // Handle Paragraphs
    if (line.trim() !== "") {
      // Inline styling parser (very simple: replaces `text` with code blocks or **text** with bold)
      let styledText: React.ReactNode = line;

      // Handle simple bold mapping
      if (line.includes("**")) {
        const parts = line.split("**");
        styledText = parts.map((part, idx) => (idx % 2 === 1 ? <strong key={idx} className="font-bold text-fg">{part}</strong> : part));
      }

      // Handle simple inline code mapping
      if (line.includes("`")) {
        const textStr = line;
        const parts = textStr.split("`");
        styledText = parts.map((part, idx) => (idx % 2 === 1 ? <code key={idx} className="px-1.5 py-0.5 rounded bg-muted-bg text-primary font-mono text-xs">{part}</code> : part));
      }

      elements.push(
        <p key={i} className="text-sm sm:text-base text-muted-fg leading-relaxed mb-4">
          {styledText}
        </p>
      );
    }
  }

  return elements;
}

export default async function BlogPostDetails({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-28 pb-16 bg-bg relative">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back navigation */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-primary hover:text-primary-hover mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          BACK TO LOGS
        </Link>

        {/* Post Metadata Header */}
        <article className="border-b border-border-color pb-8 mb-8">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-fg mb-4">
            <span className="text-primary uppercase tracking-widest font-bold">
              // {post.category}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-fg mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-muted-bg text-muted-fg text-[10px] font-mono border border-border-color/30"
              >
                <Tag className="h-2.5 w-2.5 text-primary" />
                {tag}
              </span>
            ))}
          </div>
        </article>

        {/* Content Body */}
        <div className="prose prose-invert max-w-none">
          {renderMarkdownContent(post.content)}
        </div>
      </div>
    </div>
  );
}

export const dynamicParams = false;
export const revalidate = false;
