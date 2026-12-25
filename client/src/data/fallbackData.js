export const STACK_ROWS = [
  {
    dir: "left",
    items: [
      "Python", "Flask", "Pandas", "NumPy", "Scikit-learn",
      "Plotly", "MySQL", "SQL", "Power BI", "MS Excel"
    ]
  },
  {
    dir: "right",
    items: [
      "Tableau", "R Programming", "dplyr", "ggplot2", "tidyr",
      "PostgreSQL", "SQLite", "Pytest", "REST APIs", "Data Modeling"
    ]
  },
  {
    dir: "left",
    items: [
      "HTML5", "CSS3", "JavaScript", "React", "Node.js",
      "MongoDB", "Agentic AI", "Prompt Engineering", "GitHub", "VS Code"
    ]
  },
  {
    dir: "right",
    items: [
      "Statistical Analysis", "ETL Pipelines", "KPI Dashboards", "Session Auth",
      "Anomaly Detection", "IoT Analytics", "Express.js", "Java", "Pivot Tables", "Git Workflows"
    ]
  }
];

export const SERVICES = [
  {
    num: "01",
    title: "FULL-STACK PYTHON, FLASK & MERN APPLICATIONS",
    desc: "End-to-end web applications with modular Flask blueprints, React + Node.js + MongoDB architectures, session authentication, REST endpoints, and responsive frontends."
  },
  {
    num: "02",
    title: "DATA ANALYTICS & BUSINESS INTELLIGENCE",
    desc: "Automated data cleaning with Pandas, KPI tracking, Power BI & Tableau dashboards, and Excel modeling (Pivot Tables, VLOOKUP) to surface profit drivers."
  },
  {
    num: "03",
    title: "ANOMALY DETECTION & APPLIED ML",
    desc: "Statistical outlier and anomaly detection using Robust Z-Score (MAD) and Scikit-learn Isolation Forest, backed by co-authored ML research papers."
  },
  {
    num: "04",
    title: "RELATIONAL & NOSQL DATABASE ARCHITECTURE",
    desc: "Normalized schema design, parameterized queries, and transactional integrity across MySQL, SQLite, PostgreSQL, and MongoDB."
  },
  {
    num: "05",
    title: "AI-ACCELERATED WORKFLOWS & PROMPTING",
    desc: "Human-led engineering with Claude, ChatGPT, Gemini, and Antigravity—combining deterministic calculation engines with optional LLM plain-English explainers."
  }
];

export const FALLBACK_PROJECTS = [
  {
    order: 1,
    slug: "ai-business-detective",
    meta: "/ 01 — AI & DATA ANALYTICS",
    titleMain: "AI BUSINESS",
    titleItalic: "Detective",
    lead: "Automated multi-format sales diagnostics & anomaly intelligence.",
    description:
      "Ingests messy sales files across 6+ formats (CSV, Excel, ODS, JSON, PDF, Power BI), cleans data without zeroing missing profit, ranks month-over-month drivers, and detects anomalies via Robust Z-Score & Isolation Forest.",
    githubUrl: "https://github.com/tahseinrefath?tab=repositories",
    caseStudyKicker: "01 / AI & DATA ANALYTICS",
    caseStudyTitle: "AI Business Detective",
    highlights: [
      "Automated data cleaning & Data Quality Score (keeps missing profit blank, never silent 0).",
      "Month-over-month contribution ranking across Category, Region, Product, and Product × Region.",
      "Dual anomaly detection: Robust Z-Score (MAD) + Scikit-learn Isolation Forest.",
      "Plain-English rule-based explainer + optional Claude AI + 48 automated pytest tests."
    ]
  },
  {
    order: 2,
    slug: "digital-lost-and-found",
    meta: "/ 02 — FULL-STACK WEB",
    titleMain: "DIGITAL LOST &",
    titleItalic: "Found",
    lead: "5-factor weighted similarity matching across 13 languages.",
    description:
      "Centralized platform to report lost and found items with a 5-factor weighted similarity matching engine (High ≥75%, Medium 50–74%, Possible 40–49%) and a 13-language interface built with Flask, MySQL, and Jinja2.",
    githubUrl: "https://github.com/tahseinrefath?tab=repositories",
    caseStudyKicker: "02 / FULL-STACK WEB",
    caseStudyTitle: "Digital Lost & Found System",
    highlights: [
      "Weighted Similarity Engine: Item Name (40%), Category (20%), Location (20%), Description (10%), Date (10%).",
      "Match tiers: High (≥75%), Medium (50–74%), Possible (40–49%).",
      "Session-protected routes, sanitized image uploads (max 5 MB), parameterized MySQL, and 13 languages including RTL Arabic."
    ]
  },
  {
    order: 3,
    slug: "nehru-canteen-system",
    meta: "/ 03 — 1ST PLACE CELESTRA '26",
    titleMain: "NEHRU CANTEEN",
    titleItalic: "System",
    lead: "Real-time digital token & campus ordering architecture.",
    description:
      "Final-year capstone replacing physical counter queues with online ordering, payments, automated digital tokens, live order tracking, and staff sales reports using Python, Flask, and MySQL.",
    githubUrl: "https://github.com/tahseinrefath?tab=repositories",
    caseStudyKicker: "03 / 1ST PLACE CELESTRA '26",
    caseStudyTitle: "Nehru Canteen Management System",
    highlights: [
      "Online food ordering, payments, digital token queue, live status tracking, and staff sales reports.",
      "Built with Python, Flask, MySQL, HTML5, CSS3, and JavaScript.",
      "Awarded 1st Place at Celestra '26 Software Expo, Nehru Arts & Science College."
    ]
  },
  {
    order: 4,
    slug: "r-programming-ml-research",
    meta: "/ 04 — INTERNSHIP & RESEARCH",
    titleMain: "R PROGRAMMING &",
    titleItalic: "ML Research",
    lead: "Statistical data science & co-authored machine learning papers.",
    description:
      "Completed R Programming Data Science internship at Npro Technologies (data cleaning, statistical analysis, ggplot2 visualizations) and co-authored 2 Machine Learning research papers during B.Sc. CS & Data Science.",
    githubUrl: "",
    caseStudyKicker: "04 / EDUCATION & CERTIFICATIONS",
    caseStudyTitle: "Credentials & Research",
    highlights: [
      "B.Sc. Computer Science with Data Science (2026): Nehru Arts & Science College, Bharathiar University (CGPA 7.1/10).",
      "R Programming Intern: Npro Technologies (Bangalore, Remote • Nov–Dec 2024).",
      "2 Co-authored ML Research Papers & Home Decoration & Organisation Hackathon (Sep 2025).",
      "Certifications: IBM Python for Data Science, IIT Bombay R Programming, Infosys IoT Analytics, LearnQuest Java, MERN."
    ]
  }
];
