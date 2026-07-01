# Pozhilan A — Engineering Portfolio

A high-performance, awards-standard engineering portfolio built for **Pozhilan A**, optimized for technical recruiters, hiring managers, and engineering teams. This portfolio showcases projects, internships, hackathon milestones, and verified credentials with a fast, responsive, and modern user experience.

Live Website: [pozhilan.dev](https://github.com/Pozhilan2006) (Replace with deployment URL)

---

## 🛠️ Technology Stack

*   **Framework:** Next.js 16/15 (App Router, Server Components by default)
*   **Language:** TypeScript (Strict type configurations)
*   **Styling:** Tailwind CSS v4 (Optimized compiled styling utilities)
*   **Animations:** Framer Motion 12 (Using custom cubic-bezier ease-out-expo physics)
*   **Graphics:** React Three Fiber & Drei (Client-side lazy-loaded WebGL Web3 particle core)
*   **Icons:** Lucide React (Vector graphic library primitives)
*   **Database Integration:** MongoDB (For transaction auditing caches)
*   **Theme Management:** Dark-mode-first with seamless Light-mode toggle (Tailwind class-based variables)

---

## 🚀 Key Highlights & Projects

### 🌟 Centerpiece Project: **Vetrix**
An AI-powered conversational Web3 transaction builder and virtual assistant.
*   **Core Logic:** Translates natural language prompts (e.g. *"Transfer 0.5 ETH to 0x..."*) into executable, estimated gas payloads.
*   **Rasa NLP & Custom Regex:** Extracts token slots and sanitizes 42-character recipient addresses safely.
*   **Non-Custodial Design:** Keeps user private keys secure by building unsigned payloads on the FastAPI backend and requesting client-side signatures on the React UI using Ethers.js and MetaMask.

### 💼 Professional Internships
1.  **Full Stack Developer Intern — Bannari Amman Institute of Technology (Dec 2025 - Mar 2026)**
    *   Wrote backend REST APIs in Python.
    *   Maintained React interface views.
    *   Refactored relational joins, reducing dashboard query latencies.
2.  **Python Automation Intern — Data Patterns (Mar 2025 - May 2025)**
    *   Engineered BeautifulSoup specification scrapers.
    *   Built data-cleaning pipelines in Pandas.
    *   Wrote network drop exception handling, automating specification logging.

### 📚 Other Featured Projects
*   **EchoScribe:** Real-time speech transcription dashboard with voice keyword extraction.
*   **WorldOfBooks Explorer:** Next.js book curation catalog using PostgreSQL and Prisma, verified via Playwright end-to-end tests.
*   **Flash Loan Attack Detector:** Machine learning transaction classifier that analyzes simulated DeFi exploit attempts.
*   **Transport Record Maintenance Application:** Express/MongoDB logistics fleet log and compliance tracker.
*   **Forest Fire Detection System:** PyTorch climate sensor anomaly detection model.

---

## ⚡ Performance Optimization Profile

The site is built to load under **1 second** and hit perfect **Lighthouse** metrics:
1.  **WebGL Dynamic Loading:** React Three Fiber Canvas modules are split and dynamically imported (`ssr: false`) to avoid blocking initial hydration.
2.  **Interactive Canvas Particles:** Built-in mouse attraction grid using a lightweight, raw 2D HTML5 Canvas that pauses when out of view.
3.  **Bespoke Markdown Compiler:** Dynamic blog routes utilize a lightweight parser to render headers, bullet points, inline code, and syntax blocks without loading heavy dependencies.
4.  **Static Site Pre-rendering:** All dynamic pages use `generateStaticParams()` to pre-compile HTML at build time.

---

## 💻 Getting Started Locally

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation
1.  Clone the repository:
    ```bash
    git clone https://github.com/pozhilan-a/portfolio.git
    cd portfolio
    ```
2.  Install dependencies:
    ```bash
    npm install --legacy-peer-deps
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build Production Version
```bash
npm run build
npm run start
```
