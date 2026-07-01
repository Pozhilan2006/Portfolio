import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pozhilan A | Software Engineer & AI Specialist",
  description: "Portfolio of Pozhilan A, Software Engineer and AI specialist. Designing high-performance cognitive systems, scalable distributed architectures, and modern web applications.",
  keywords: ["Software Engineer", "AI Engineer", "Machine Learning", "Full Stack Developer", "Next.js", "FastAPI", "React", "Germany Software Development"],
  authors: [{ name: "Pozhilan A" }],
  openGraph: {
    title: "Pozhilan A | Software & AI Engineer Portfolio",
    description: "Sleek, high-performance developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.",
    type: "website",
    locale: "en_IE"
  },
  twitter: {
    card: "summary_large_image",
    title: "Pozhilan A | Software & AI Engineer Portfolio",
    description: "Sleek, high-performance developer portfolio built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion."
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              var stored = localStorage.getItem("portfolio-theme");
              if (stored === "light" || (!stored && window.matchMedia("(prefers-color-scheme: light)").matches)) {
                document.documentElement.classList.add("light");
              } else {
                document.documentElement.classList.remove("light");
              }
            } catch (_) {}
          })();
        `}} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
