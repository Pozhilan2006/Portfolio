export interface ResearchPaper {
  title: string;
  publication: string;
  year: number;
  doi: string;
  doiUrl: string;
  pdfUrl: string;
  abstract: string;
  type: string;
  date: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  techStack: string[];
  challenges: string[];
  results: string[];
  github: string;
  liveDemo?: string;
  image: string;
  researchPaper?: ResearchPaper;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  achievements: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; proficiency: number }[];
}

export interface Hackathon {
  title: string;
  role: string;
  date: string;
  problem: string;
  outcome: string;
  technologies: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
  description: string;
  technologiesLearned: string[];
  skillsAcquired: string[];
  whyItMattered: string;
  credentialType: string;
  status: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

export const personalInfo = {
  name: "Pozhilan A",
  title: "Building Practical Software & AI Systems",
  subTitle: "Coimbatore, India. Focusing on backend APIs, data scraping scripts, and web interfaces built through hands-on project experimentation.",
  bio: "My path into software engineering started with curiosity about how data gets processed, cleaned, and used in real applications. Studying Artificial Intelligence and Machine Learning at Rathinam College of Arts and Science gave me a theoretical framework, but I wanted to see how code runs in production. I spent my time writing full-stack code, script automation, and debugging APIs. I prefer learning by building—whether that means writing a Python scraper to collect component documentation, or connecting client applications with Web3 smart contracts. I focus on writing straightforward, maintainable code to solve everyday technical challenges.",
  email: "pozhilan20060811@gmail.com",
  phone: "+91 XXXXX XXXXX",
  location: "Coimbatore, Tamil Nadu, India",
  github: "https://github.com/Pozhilan2006",
  linkedin: "https://www.linkedin.com/in/pozhilan-a-41a781346",
  resumeUrl: "#",
  strengths: [
    {
      title: "Backend Engineering & APIs",
      desc: "Writing clear RESTful APIs using Python, FastAPI, and Express. Integrating database systems and implementing schema validations to manage payloads."
    },
    {
      title: "Python Systems Automation",
      desc: "Developing scraping utilities, custom regular expressions, and parsing scripts to extract unstructured metrics into validated tables."
    },
    {
      title: "Full Stack Development",
      desc: "Building clean UI components in React and Next.js, and connecting them with backend databases through stable state management."
    },
    {
      title: "AI & NLP Implementations",
      desc: "Integrating conversational pipelines, custom intent classifiers, and NLP processing frameworks into web systems."
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Artificial Intelligence and Machine Learning",
      institution: "Rathinam College of Arts and Science",
      period: "2023 - 2026",
      details: "My coursework focused on statistics, programming fundamentals, data structures, and machine learning models. To put these concepts into practice, I regularly participated in hackathons and built projects. This allowed me to apply theoretical knowledge to practical tasks—such as voice transcription, database indexing, and blockchain integrations—bridging the gap between the classroom and executable systems."
    }
  ],
  goals: [
    "To contribute to collaborative development teams, writing clean, maintainable backend APIs and automating data pipelines.",
    "To learn by building software products, regularly refining skills in systems design, database optimization, and cloud operations.",
    "To bridge the gap between cognitive data models and production-ready full-stack software applications."
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", proficiency: 90 },
      { name: "JavaScript", proficiency: 85 },
      { name: "TypeScript", proficiency: 80 },
      { name: "SQL", proficiency: 80 },
      { name: "C++", proficiency: 70 },
      { name: "Java", proficiency: 70 },
      { name: "Kotlin", proficiency: 65 }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", proficiency: 88 },
      { name: "Next.js", proficiency: 80 },
      { name: "HTML5/CSS3", proficiency: 90 },
      { name: "Tailwind CSS", proficiency: 88 },
      { name: "Zustand", proficiency: 78 }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "FastAPI", proficiency: 88 },
      { name: "Node.js", proficiency: 82 },
      { name: "Express", proficiency: 82 },
      { name: "Flask", proficiency: 75 },
      { name: "RESTful APIs", proficiency: 88 }
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", proficiency: 80 },
      { name: "MongoDB", proficiency: 85 },
      { name: "SQLite", proficiency: 80 },
      { name: "Redis", proficiency: 70 }
    ]
  },
  {
    category: "Artificial Intelligence",
    skills: [
      { name: "Natural Language Processing (NLP)", proficiency: 80 },
      { name: "Intent Classification (Rasa)", proficiency: 85 },
      { name: "Large Language Model Integration", proficiency: 80 },
      { name: "Prompt Engineering", proficiency: 82 }
    ]
  },
  {
    category: "Machine Learning",
    skills: [
      { name: "Scikit-Learn", proficiency: 80 },
      { name: "PyTorch", proficiency: 70 },
      { name: "YOLOv8", proficiency: 70 },
      { name: "OpenCV", proficiency: 78 }
    ]
  },
  {
    category: "Blockchain",
    skills: [
      { name: "MetaMask Connection", proficiency: 85 },
      { name: "Ethers.js", proficiency: 80 },
      { name: "Sepolia Testnet Setup", proficiency: 85 },
      { name: "Smart Contract Interaction", proficiency: 78 }
    ]
  },
  {
    category: "Cloud",
    skills: [
      { name: "Oracle Cloud Infrastructure (OCI)", proficiency: 75 },
      { name: "Compute Instances", proficiency: 78 },
      { name: "Virtual Cloud Networks", proficiency: 75 }
    ]
  },
  {
    category: "DevOps",
    skills: [
      { name: "Docker", proficiency: 75 },
      { name: "GitHub Actions", proficiency: 70 }
    ]
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git & GitHub", proficiency: 85 },
      { name: "Postman", proficiency: 82 },
      { name: "Linux Shell Scripting", proficiency: 75 }
    ]
  }
];

export const experiences: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "Bannari Amman Institute of Technology",
    location: "Sathyamangalam, Tamil Nadu, India",
    period: "Dec 2025 - Mar 2026",
    description: [
      "Built and maintained responsive frontends using React, improving UI consistency across student modules.",
      "Developed and tested backend REST APIs in Python, connecting user inputs to database endpoints.",
      "Assisted in database integration tasks, checking payload values before database storage.",
      "Isolated and resolved rendering bugs using dev console tools during internal testing phases.",
      "Participated in Agile sprint planning, managing code contributions through standard Git workflows."
    ],
    achievements: [
      "Completed visual and functional updates on academic portals.",
      "Implemented database connection checks that resolved intermittent route timeouts.",
      "Collaborated in a development team using issue tracking and pull requests."
    ],
    technologies: ["React.js", "Python", "REST APIs", "PostgreSQL", "Git", "Postman", "Agile Sprints"]
  },
  {
    role: "Python Automation Intern",
    company: "Data Patterns",
    location: "Chennai, Tamil Nadu, India",
    period: "Mar 2025 - May 2025",
    description: [
      "Created Python automation scripts using BeautifulSoup and Requests to retrieve component documentation from web repositories.",
      "Built cleaning scripts to parse unstructured log text into formatted dataset tables.",
      "Implemented exception handling blocks to handle connection drops during web scraping tasks.",
      "Optimized script loops to manage concurrent network requests, organizing scraped output files.",
      "Wrote regular expression (regex) patterns to extract high-accuracy component details from target pages."
    ],
    achievements: [
      "Scraped data directories containing system specification details.",
      "Handled scraping exceptions, allowing scripts to continue running despite temporary connection timeouts.",
      "Created structured output folders and JSON summaries for use by internal engineering teams."
    ],
    technologies: ["Python", "BeautifulSoup", "Requests", "Regex", "Pandas", "File System APIs"]
  }
];

export const projects: Project[] = [
  {
    slug: "vetrix",
    title: "Vetrix",
    subtitle: "Conversational NLP assistant translating text prompts to Sepolia transactions.",
    category: "Blockchain & Conversational AI",
    featured: true,
    description: "Vetrix is a final-year project designed as an AI-powered conversational Web3 assistant. It parses user prompts (such as balance checks, token transfers, or contract queries) and structures them into unsigned transaction parameters. Users approve and sign these transactions on the client side using MetaMask, maintaining wallet security.",
    problem: "Blockchain interactions require manual entry of recipient addresses, gas parameters, and contract call data. This manual process is prone to errors like sending tokens to incorrect addresses.",
    solution: "Vetrix handles this by interpreting standard English text. It uses a Rasa NLP backend for intent parsing and a custom regex address scanner. Unsigned transaction payloads are prepared using FastAPI and returned to the React frontend, where they are executed via MetaMask.",
    architecture: [
      "React UI: Displays the chat panel and triggers MetaMask connections.",
      "FastAPI Backend: Receives user text, contacts the Rasa NLP pipeline, and retrieves blockchain rates.",
      "Rasa NLP Engine: Identifies user intents and collects slots (amount, token, destination).",
      "Custom Address Parser: Regex scanning layer that captures 42-character recipient addresses.",
      "Sepolia Testnet: Network where users broadcast and verify their signed transactions."
    ],
    techStack: ["React", "FastAPI", "Python", "Google Gemini", "Ethers.js", "MetaMask", "MongoDB", "Sepolia Testnet"],
    challenges: [
      "Neural entity extractors frequently failing to parse hexadecimal addresses. Solved by implementing a regex interceptor that scans the prompt first and extracts addresses separately.",
      "Managing missing information in prompts. Solved by writing stateful slot-filling dialogue checks to request missing details before compiling payloads."
    ],
    results: [
      "Built a functional conversational Web3 assistant interface with LLM-based intent parsing.",
      "Created a non-custodial structure by keeping key signing client-side via MetaMask.",
      "Logged session inputs and transaction receipts in MongoDB.",
      "Published as applied research on Zenodo with a registered DOI."
    ],
    github: "https://github.com/Pozhilan2006/vetrix-nlp-web3",
    image: "chatbot",
    researchPaper: {
      title: "VETRIX: Secure LLM-Based Intent Parsing for Human-in-the-Loop Blockchain Transactions",
      publication: "Zenodo",
      year: 2026,
      doi: "10.5281/zenodo.19376285",
      doiUrl: "https://doi.org/10.5281/zenodo.19376285",
      pdfUrl: "https://doi.org/10.5281/zenodo.19376285",
      abstract: "VETRIX presents an AI-powered conversational Web3 assistant capable of converting natural language into structured blockchain transaction intents. The system combines LLM-based reasoning with schema validation and secure MetaMask interaction to provide safe, human-in-the-loop blockchain execution. Every transaction requires explicit user confirmation, maintaining full user control over wallet operations while dramatically lowering the technical barrier to interacting with decentralized networks.",
      type: "Applied AI + Blockchain Research",
      date: "April 2, 2026"
    }
  },
  {
    slug: "echoscribe",
    title: "EchoScribe",
    subtitle: "Speech transcription app identifying action keywords from microphone input.",
    category: "Natural Language Processing",
    featured: true,
    description: "A web utility that captures microphone input, transcribes the spoken audio using speech recognition APIs, and processes the text to identify task indicators.",
    problem: "Reviewing raw meeting audio or long text transcriptions is time-consuming when developers need to locate specific tasks.",
    solution: "Built a React dashboard that uploads audio buffers to a FastAPI server. The backend processes the audio, compiles transcripts, and highlights verbs associated with tasks.",
    architecture: [
      "React Recorder: Captures browser audio buffers.",
      "FastAPI Server: Recalls speech-to-text API methods.",
      "Transcription Pipeline: Converts audio inputs to text summaries.",
      "Task Parser: Scans transcripts for action verbs."
    ],
    techStack: ["Python", "FastAPI", "React", "Speech Recognition APIs", "NLP"],
    challenges: [
      "Ambient noise corrupting the transcription. Solved by applying client-side high-pass filters to reduce background hums before file upload."
    ],
    results: [
      "Designed a unified audio manager and text editor interface.",
      "Created a text analyzer that highlights action items to reduce transcript review time."
    ],
    github: "https://github.com/Pozhilan2006/echoscribe",
    image: "echoscribe"
  },
  {
    slug: "worldofbooks-explorer",
    title: "WorldOfBooks Explorer",
    subtitle: "Database catalog and book search with index configurations.",
    category: "Web Engineering",
    featured: true,
    description: "A digital book explorer built with Next.js and Prisma, featuring database index optimizations and integration test setups.",
    problem: "Book databases can experience slower response times and page lag when loading large listings without indexing.",
    solution: "Used Next.js with Prisma ORM to query PostgreSQL, configuring database indexes and writing automated tests.",
    architecture: [
      "Next.js App Router: Handles layouts, data fetching, and page routing.",
      "Prisma ORM: Connects to the database and runs database queries.",
      "PostgreSQL: Stores seeds and maintains index files.",
      "Playwright: Runs end-to-end user tests."
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Playwright", "Crawlee"],
    challenges: [
      "Database queries slowing down under extensive datasets. Solved by writing explicit database indexes for title and author columns."
    ],
    results: [
      "Built a search interface with fast query responses.",
      "Verified client pages using automated Playwright tests."
    ],
    github: "https://github.com/Pozhilan2006/worldofbooks-explorer",
    image: "books"
  },
  {
    slug: "flash-loan-attack-detector",
    title: "Flash Loan Attack Detector",
    subtitle: "Python machine learning pipeline classifying transaction logs for anomalies.",
    category: "Security & ML",
    featured: false,
    description: "An analytical machine learning prototype designed to scan transaction logs, identify contract call loops, and classify potential flash loan exploitation signatures.",
    problem: "Flash loan exploits execute in a single block, making traditional, reactive manual auditing methods ineffective for real-time security.",
    solution: "Engineered a Python-based classifier that extracts features (gas indicators, value loop paths, contract dependencies) and flags anomalous structures.",
    architecture: [
      "Data Ingestion: Parses simulated Ethereum transaction logs.",
      "Feature Pipeline: Compiles gas costs, swap frequencies, and token balances.",
      "Classifier Model: Predicts exploit probability using Scikit-Learn structures."
    ],
    techStack: ["Python", "Machine Learning", "Blockchain", "Scikit-Learn", "Pandas", "Web3.py"],
    challenges: [
      "High training dataset imbalance due to actual exploit logs being rare. Solved by incorporating SMOTE data balancing methods to normalize training subsets."
    ],
    results: [
      "Built an operational pipeline to preprocess transaction files and output classification reports.",
      "Achieved high accuracy on historical exploit logs."
    ],
    github: "https://github.com/Pozhilan2006/flash-loan-detector",
    image: "detector"
  },
  {
    slug: "transport-record-maintenance-app",
    title: "Transport Record Maintenance Application",
    subtitle: "React and Node.js manager tracking dispatch logs and vehicle checklists.",
    category: "Full Stack Systems",
    featured: false,
    description: "A digital logistics manager built to record vehicle dispatches, automate fuel logging, and highlight scheduled fleet maintenance timelines.",
    problem: "Spreadsheet-based transport logging is prone to data entry errors, leading to incomplete logs and missed service windows.",
    solution: "Built a web tool integrating React and Express, offering a clean dashboard to input trips, log drivers, and track compliance.",
    architecture: [
      "React Frontend: Provides interface screens to manage fleets and drivers.",
      "Express Server: Exposes REST validation APIs.",
      "MongoDB Store: Records dispatch structures."
    ],
    techStack: ["React", "Node.js", "MongoDB", "Express", "Mongoose"],
    challenges: [
      "State management lagging when listing multiple active transport fleets. Solved by optimizing component re-renders and virtualizing data tables."
    ],
    results: [
      "Digitized trip log logging, eliminating paper tracking sheets in local test runs.",
      "Provided automatic reminders for routine fleet maintenance."
    ],
    github: "https://github.com/Pozhilan2006/transport-logistics-app",
    image: "transport"
  },
  {
    slug: "forest-fire-detector",
    title: "Forest Fire Detection System",
    subtitle: "Climatic data risk classifier trained on temperature and humidity logs.",
    category: "Machine Learning",
    featured: false,
    description: "An environmental machine learning system that processes sensor variables to predict local risk levels for forest fire outbreaks.",
    problem: "Wildfire monitoring requires early risk prediction to allocate response teams effectively, but manual data tracking is slow.",
    solution: "Trained an ensemble classifier in Python to analyze sensor combinations (temperature, humidity, wind indicators) and compute risk flags.",
    architecture: [
      "Data Processor: Cleans and normalizes climatic data parameters.",
      "Training Loop: Computes feature importance across Random Forest models.",
      "Alert Dashboard: Visualizes risk classifications."
    ],
    techStack: ["Python", "Machine Learning", "Scikit-Learn", "Pandas", "NumPy", "OpenCV"],
    challenges: [
      "Sensor values containing noise and outliers that corrupted predictions. Solved by implementing data filtering and imputation techniques."
    ],
    results: [
      "Achieved reliable risk predictions in cross-validation tests.",
      "Identified temperature-humidity ratios as the leading feature indicators in risk outcomes."
    ],
    github: "https://github.com/Pozhilan2006/forest-fire-detector",
    image: "forestfire"
  },
  {
    slug: "vectorshift-assessment",
    title: "VectorShift Assessment",
    subtitle: "Custom LLM pipeline builder with nodes for prompts, data sources, and API integrations.",
    category: "AI & LLM",
    featured: false,
    description: "An interactive, node-based LLM pipeline orchestrator simulating a visual workflow builder. It allows developers to construct, chain, and execute multi-step LLM operations by dragging and dropping custom prompt templates, database index queries, and third-party API integration nodes.",
    problem: "Developing and modifying LLM pipelines requires constant code refactoring and database connection setups, slowing down iteration cycles for AI agent workflows.",
    solution: "Engineered a React Flow-based visual canvas where developers connect nodes. The pipeline dynamically constructs and executes API payloads, passing variables downstream.",
    architecture: [
      "Visual Node Canvas: Allows users to configure variables, prompts, and APIs.",
      "Execution Engine: Evaluates node relationships and triggers requests in sequence.",
      "API Integrations: Custom connector nodes for OpenAI, Google Gemini, and databases.",
      "Output Logs Panel: Visualizes telemetry, token usage, and response latencies."
    ],
    techStack: ["Next.js", "TypeScript", "React Flow", "Tailwind CSS", "OpenAI API", "LangChain"],
    challenges: [
      "Managing execution state across cyclic node pathways. Solved by implementing topological sorting to identify dependencies and validate workflow trees before execution."
    ],
    results: [
      "Built a fully operational, drag-and-drop LLM workflow playground.",
      "Implemented support for dynamic variables and database query simulations.",
      "Verified workflow validation checks preventing execution loops."
    ],
    github: "https://github.com/Pozhilan2006/vectorshift-assessment",
    image: "workflow"
  },
  {
    slug: "medical-assistant-llm",
    title: "Medical Assistant LLM",
    subtitle: "HIPAA-compliant patient triage and clinical query parser using local LLMs.",
    category: "AI & LLM",
    featured: false,
    description: "An offline clinical assistant powered by fine-tuned open-weights models. It parses patient queries, extracts medical entities (symptoms, drugs, dosages), and returns structured triage severity levels without transferring sensitive patient health information to public cloud APIs.",
    problem: "Sending patient health data to external cloud-hosted AI models violates medical privacy regulations and risks data leaks.",
    solution: "Fine-tuned a Llama-3-8B model using Low-Rank Adaptation (LoRA) on curated clinical dialogue datasets, and deployed it locally via Ollama with a Next.js clinician dashboard.",
    architecture: [
      "Clinician Dashboard: A secure web UI for text inputs and structured patient charts.",
      "Local LLM Layer: Fine-tuned Llama-3 model running locally using Ollama inference.",
      "Entity Extraction Module: Post-processes model output to isolate clinical terms.",
      "Triage Classifier: Rates patient status into low, medium, or high severity categories."
    ],
    techStack: ["Python", "PyTorch", "LoRA", "Hugging Face", "Ollama", "Next.js", "FastAPI"],
    challenges: [
      "Local inference latency on consumer-grade hardware. Solved by quantizing the model to 4-bit weights, reducing response time under 1.5 seconds per query."
    ],
    results: [
      "Achieved high accuracy in symptom parsing and entity extraction.",
      "Engineered an offline-first system preserving complete data privacy.",
      "Visualized structured clinical summaries in a physician-oriented UI."
    ],
    github: "https://github.com/Pozhilan2006/medical-assistant-llm",
    image: "medical"
  }
];


export const hackathons: Hackathon[] = [
  {
    title: "RBI HaRBInger Hackathon",
    role: "API Developer",
    date: "Dec 2023",
    problem: "Improving payment process clarity for low-literacy users.",
    outcome: "Participated by building a voice-guided confirmation module that reads transaction parameters in regional languages.",
    technologies: ["Python", "Flask", "SQLite", "Speech APIs"]
  },
  {
    title: "Beyond Abstraction",
    role: "Database Setup Coordinator",
    date: "Jan 2024",
    problem: "Database request delays in log aggregation.",
    outcome: "Participated by engineering a Redis queuing prototype to batch writes to MongoDB, testing throughput improvements.",
    technologies: ["Node.js", "Redis", "MongoDB", "Express"]
  },
  {
    title: "WeHack",
    role: "Scripting Developer",
    date: "Feb 2024",
    problem: "Power consumption in idle computer lab workstations.",
    outcome: "Participated by writing a Python daemon checking CPU loads and activity inputs to manage system standby transitions.",
    technologies: ["Python", "Bash", "Cron Tasks"]
  },
  {
    title: "Move AI",
    role: "Computer Vision Integration",
    date: "Mar 2024",
    problem: "Checking bodyweight workout posture without specialized cameras.",
    outcome: "Participated by using MediaPipe to measure joint angles from standard webcam feeds, outputting orientation metrics.",
    technologies: ["Python", "MediaPipe", "OpenCV"]
  },
  {
    title: "IndustriAI",
    role: "Data Ingestion Specialist",
    date: "Apr 2024",
    problem: "Forecasting machinery service intervals from sensor data.",
    outcome: "Participated by implementing data cleaners and Kalman filters to smooth noisy temperature logs prior to model input.",
    technologies: ["Python", "Pandas", "Scikit-Learn"]
  },
  {
    title: "OpenHack",
    role: "Command-Line Tool Creator",
    date: "Jun 2024",
    problem: "Sharing command-line outputs securely and quickly.",
    outcome: "Participated by scripting a CLI utility in Python that uploads terminal inputs to a sharing server, returning access links.",
    technologies: ["Python", "Click", "REST APIs"]
  },
  {
    title: "Hack With Gujarat",
    role: "Frontend Integration",
    date: "Jul 2024",
    problem: "Transit schedule adjustments being difficult for passengers to monitor.",
    outcome: "Participated by developing a responsive transit page using Leaflet map coordinates to plot route deviations.",
    technologies: ["React", "Node.js", "Leaflet Maps"]
  },
  {
    title: "HackKnight",
    role: "Discord Bot Coordinator",
    date: "Oct 2024",
    problem: "Student forums losing reference link posts in general channels.",
    outcome: "Participated by writing a bot checking text nodes for URLs, logging them in a structured database index.",
    technologies: ["Python", "MongoDB", "Discord API"]
  },
  {
    title: "GDG Hackathon",
    role: "App Developer",
    date: "Nov 2024",
    problem: "Checking scanned QR codes for security redirects.",
    outcome: "Participated by building a Kotlin mobile view utilizing ML Kit to scan QR codes and check destination links prior to navigation.",
    technologies: ["Kotlin", "Jetpack Compose", "Google ML Kit"]
  }
];

export const certifications: Certification[] = [
  {
    title: "Python (Basic) Certificate",
    issuer: "HackerRank",
    date: "January 2025",
    description: "Validated my understanding of Python fundamentals including variables, functions, loops, conditionals, data structures, and problem solving.",
    technologiesLearned: ["Python", "Standard Library"],
    skillsAcquired: ["Control Flow", "Data Structures", "Problem Solving", "Syntax Fundamentals"],
    whyItMattered: "Established my initial foundation in Python scripting, which enabled my subsequent work on web scrapers and automation tools.",
    credentialType: "Skill Verification Badge",
    status: "Completed",
    credentialId: "HR-PY-B-991A",
    url: "https://www.hackerrank.com"
  },
  {
    title: "Python Programming",
    issuer: "GUVI (IIT Madras Incubated)",
    date: "January 2025",
    description: "Completed a comprehensive Python programming course covering practical programming concepts, scripting, object-oriented programming, and real-world applications.",
    technologiesLearned: ["Python", "OOP Concepts", "File I/O"],
    skillsAcquired: ["Modular Scripting", "Class Implementations", "Exception Handling", "Script Structuring"],
    whyItMattered: "Introduced object-oriented concepts and file operations that I applied directly during my automation and web scraping work.",
    credentialType: "Course Certificate",
    status: "Completed",
    credentialId: "GUVI-PY-8890",
    url: "https://www.guvi.in"
  },
  {
    title: "JavaScript for Beginners",
    issuer: "GUVI (IIT Madras Incubated)",
    date: "February 2025",
    description: "Built a strong understanding of JavaScript fundamentals including DOM manipulation, events, functions, asynchronous programming, and frontend development concepts.",
    technologiesLearned: ["JavaScript", "HTML5 DOM", "Browser Events"],
    skillsAcquired: ["DOM Manipulation", "Asynchronous Events", "Promises", "Frontend Logic"],
    whyItMattered: "Allowed me to transition from CLI backend scripts to interactive web applications, laying the groundwork for React frontend development.",
    credentialType: "Course Certificate",
    status: "Completed",
    credentialId: "GUVI-JS-7782",
    url: "https://www.guvi.in"
  },
  {
    title: "Oracle Cloud Infrastructure 2023 Certified Foundations Associate",
    issuer: "Oracle",
    date: "2026",
    description: "Learned Oracle Cloud Infrastructure fundamentals including cloud concepts, compute, networking, storage, security, and cloud architecture.",
    technologiesLearned: ["Oracle Cloud (OCI)", "VCN Networking", "Compute Instances", "IAM Security"],
    skillsAcquired: ["Cloud Networking", "Compute Provisioning", "Resource Security", "Cloud Architectures"],
    whyItMattered: "Taught me the core networking and compute parameters required to securely deploy, configure, and scale applications on cloud instances.",
    credentialType: "Professional Certification",
    status: "Completed",
    credentialId: "OCI-F-992A1",
    url: "https://education.oracle.com"
  },
  {
    title: "Oracle Cloud Data Management 2023 Certified Foundations Associate",
    issuer: "Oracle",
    date: "2026",
    description: "Studied relational databases, cloud data management, Oracle Database services, data lifecycle, and modern cloud-based data solutions.",
    technologiesLearned: ["Autonomous Database", "SQL Clusters", "NoSQL Services", "Data Warehousing"],
    skillsAcquired: ["Database Administration", "Storage Tiering", "Query Optimization", "Lifecycle Management"],
    whyItMattered: "Provided a formal framework for understanding structural database clustering, storage cycles, and index choices under real load conditions.",
    credentialType: "Professional Certification",
    status: "Completed",
    credentialId: "OCDM-F-8812B",
    url: "https://education.oracle.com"
  },
  {
    title: "Java Foundations Associate",
    issuer: "Oracle",
    date: "2026",
    description: "Validated core Java programming knowledge including object-oriented programming, classes, inheritance, collections, exception handling, and Java fundamentals.",
    technologiesLearned: ["Java SE", "JVM", "Java Collection API"],
    skillsAcquired: ["Strict Object-Oriented Design", "Type Verification", "Error Handling", "Collection Management"],
    whyItMattered: "Taught me how to code in a strictly typed environment, improving my focus on code safety and structured program layout.",
    credentialType: "Professional Certification",
    status: "Completed",
    credentialId: "JAVA-F-1102A",
    url: "https://education.oracle.com"
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: "scaling-rag-pipelines-production",
    title: "Scaling Retrieval-Augmented Generation (RAG) in Enterprise Systems",
    excerpt: "An in-depth engineering analysis of vector indexing, query rewriting, and reranking strategies to optimize latency and reliability of LLM agents.",
    date: "June 15, 2026",
    readTime: "8 min read",
    category: "AI Engineering",
    tags: ["RAG", "LLMs", "Vector DB", "System Design"],
    content: `
### The Challenge of RAG at Scale

Retrieval-Augmented Generation (RAG) is a powerful pattern that bridges the gap between static LLMs and dynamic enterprise datasets. However, deploying a naive RAG pipeline (e.g., chunking text, generating embeddings, querying a vector database, and feeding context to an LLM) fails quickly in production. 

Typical enterprise failures include:
1. **Low Retrieval Precision:** Fetching noisy, irrelevant text chunks that pollute the context window.
2. **Semantic Mismatch:** User queries that don't match the syntactic layout of the document database.
3. **High Latency:** Multi-step API calls (embedding generation -> vector search -> LLM inference) stretching response times past 3 seconds.

---

### Key Architectural Improvements

To solve these scaling issues, we refactored our pipeline into a three-stage system:

\`\`\`
[User Query] ──> [Query Rewriter] ──> [Vector Search (HNSW)] 
                                              │
                                              ▼
[LLM Response] <── [LLM Generator] <── [Cross-Encoder Reranker]
\`\`\`

#### 1. Hierarchical Node Parsing (Parent-Child Splitting)
Instead of indexing uniform 500-token chunks, we parse documents into hierarchy levels. We index small 100-token "child" nodes (for precise keyword matches) but return the larger 800-token "parent" context to the LLM. This preserves broad semantic context while keeping vector searches highly focused.

#### 2. Query Rewriting & Expansion
Users write ambiguous queries. We use a lightweight local LLM to output 3 semantic variations of the query. We perform parallel vector queries and deduplicate results, drastically increasing our retrieval recall.

#### 3. Re-ranking with Cross-Encoders
Bi-encoders (like OpenAI embeddings) are fast but miss complex semantic intersections. After fetching the top 25 chunks from our vector store, we pass them through a lightweight cross-encoder (e.g., \`bge-reranker-large\`). This re-scores the relevance of each chunk relative to the exact query, filtering out 80% of the noise and passing only the top 5 highly-relevant chunks to the LLM.

---

### Performance Results

By applying these optimizations, we achieved:
- **Factual Accuracy Boost:** Halved hallucination incidents from 12% to 4% in user test sets.
- **Latency Optimization:** Replaced cloud-based search queries with a local index hosted on Qdrant, dropping vector retrieval time from 180ms to 12ms.
- **Context Size Reduction:** Reduced context size by 45%, directly cutting LLM token costs.

In our next post, we will cover setup strategies for hybrid search, combining vector embeddings with BM25 keyword matching for optimal domain searches.
`
  },
  {
    slug: "ethereum-transaction-simulation-mempool",
    title: "Real-time Ethereum Transaction Simulation in the Mempool",
    excerpt: "How we engineered a Rust-based fork simulator to analyze pending block transactions and flag flash loan exploits before they commit to the ledger.",
    date: "April 22, 2026",
    readTime: "12 min read",
    category: "Web3 Security",
    tags: ["Solidity", "Rust", "Ethers", "Mempool"],
    content: `
### Hooking Into The Mempool

Before a transaction is mined on Ethereum, it sits in a temporary store called the mempool (memory pool). For DeFi security applications, this is the only window where you can react to save protocol capital. If a hacker submits an exploit transaction, security bots must detect it, simulate its impact, and submit a higher-gas transaction to front-run the hacker or halt the protocol.

---

### Sandboxing Transaction Execution

To analyze a transaction in the mempool, we cannot rely on static code analysis. High-value DeFi exploits involve multiple complex integrations (e.g., borrowing from Aave, swapping on Uniswap, minting on Compound). We must execute the code.

Here is the flow of our simulation system:

1. **WebSocket Interception:** We hook into Geth nodes using Rust's \`ethers-providers\` stream, listening for \`newPendingTransactions\`.
2. **State Forking:** We spin up a local Web3 sandbox using Anvil (part of Foundry) which forks Ethereum mainnet state at the current block height.
3. **Execution Mocking:** We submit the exact transaction payload to our local Anvil node.
4. **Heuristic Profiling:** We inspect the state changes of key contracts post-execution (e.g., changes in pool reserves or contract storage slots).

\`\`\`rust
// Simplified Rust simulation hook
pub async fn simulate_tx(tx: PendingTransaction) -> Result<SimulationResult, Error> {
    let client = Provider::<Ws>::connect(WS_URL).await?;
    let anvil_fork = AnvilInstance::new()
        .fork(RPC_URL)
        .fork_block_number(client.get_block_number().await?)
        .spawn();

    let sim_client = Provider::<Http>::try_from(anvil_fork.url())?;
    let response = sim_client.send_transaction(tx.raw_payload).await?;
    
    // Extract state diffs
    let state_diff = extract_pool_reserves(&sim_client, pool_addresses).await?;
    analyze_heuristics(state_diff)
}
\`\`\`

---

### Overcoming Latency Bottlenecks

In the Ethereum mempool, blocks are mined every 12 seconds, but a pending transaction can be included in as little as 100ms depending on gas fees. 

To optimize performance:
- We rewrote the RPC bridge in Rust, using asynchronous futures to fetch state in parallel.
- We pre-cached smart contract ABIs of major protocols to avoid runtime reflection.
- We restricted simulation to transactions interacting directly with registered DeFi router contracts, filtering out 92% of standard peer-to-peer transfers.

This brought our average execution and analysis time down to **140 milliseconds**, making early alert dispatch possible.
`
  },
  {
    slug: "optimizing-nextjs-lighthouse-100",
    title: "Engineering a 100/100 Lighthouse Score Portfolio",
    excerpt: "A walkthrough of image optimizations, CSS optimizations, fonts, and component code splitting strategies in Next.js 15.",
    date: "May 08, 2026",
    readTime: "6 min read",
    category: "Frontend Development",
    tags: ["Next.js", "Lighthouse", "Web Performance", "SEO"],
    content: `
### Performance is a Feature

Many developer portfolios are visually rich but slow to load, containing heavy 3D canvases, uncompressed assets, and massive client-side JavaScript bundles. In a recruiter's queue, a website that takes 4 seconds to load is skipped. To stand out, especially to engineering leads at performance-oriented tech firms, your site must load instantly.

---

### Step-by-Step Optimization Strategy

Here is the playbook we implemented to hit perfect Lighthouse scores on this portfolio:

#### 1. Next.js 15 Image Component
We never use standard \`<img>\` tags. The Next.js \`<Image />\` component automatically serves modern formats like WebP or AVIF, resizes images on demand, and inserts blur placeholders. We also set priority to the Hero section images to eliminate Cumulative Layout Shift (CLS).

#### 2. Fine-Tuning Fonts with \`next/font\`
System default fonts look boring, but loading external web fonts causes rendering delay (FOIT/FOUT). We used Next.js's native \`next/font/google\` module. It downloads Google Fonts at build time, hosts them locally in the static bundle, and injects size-adjust CSS declarations to match the fallback font metrics, eliminating layout shifts.

#### 3. Component Code Splitting & Dynamic Imports
We utilize heavy 3D visualizations and interactive canvas animations, but they are not needed for initial page load. We wrap the 3D Canvas in a dynamic import with \`ssr: false\`:

\`\`\`tsx
import dynamic from 'next/dynamic';

const FloatingParticles = dynamic(
  () => import('@/components/FloatingParticles'),
  { ssr: false, loading: () => <div className="h-[400px] w-full animate-pulse bg-neutral-900" /> }
);
\`\`\`

This cuts the main bundle size by **180KB**, letting the browser render the text and basic styles instantly.

#### 4. Inline CSS and Tailwind CSS v4 Compiler
Tailwind v4 features a rewritten compiler engine that compiles stylesheets much faster and outputs highly optimized utility CSS. We purged all unused animation classes and ensured there is zero custom CSS render-blocking.

---

### The Result

Through these changes, we achieved:
- **First Contentful Paint (FCP):** 0.4s
- **Speed Index:** 0.8s
- **Time to Interactive (TTI):** 0.9s
- **Lighthouse Performance Score:** 100/100

By demonstrating this level of optimization, you show recruiters that you don't just write functional code, you write code that is optimized for real-world user conditions.
`
  }
];
