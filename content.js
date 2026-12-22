/*
  ============================================================
  YOUR CONTENT — the only file you need to edit.
  ============================================================
  - Filled from your CV and your public GitHub READMEs (Dec 2026).
  - Anything still "" shows on the site as a dashed slot while draftMode
    is true. Those are facts only you know (results, what was hard, etc).
  - When you're ready to publish, run: node build.js
    It hides empty fields and puts the public site in dist/.
  - Never put text here that isn't true. Reviewers check.
*/

window.CONTENT = {
  draftMode: true,

  // ---------- Fast lane: the first 10 seconds ----------
  site: {
    url: "https://shaznasalman.github.io/",   // your final web address; change it if you buy a domain
    name: "Shazna Salman",
    role: "Software engineer · data & ML",
    positioning: "I build full-stack products and machine-learning models that explain themselves.",
    subheadline: "Former team lead at MountainOrg. Now researching time-to-employment for IT graduates in Sri Lanka, using 1,175 real survey responses.",
    location: "Kurunegala, Sri Lanka",
    availability: "Open to software engineering roles",
    timezone: "Asia/Colombo",
    description: "Shazna Salman, software engineer in Sri Lanka. Full-stack products, explainable ML and research on graduate employability."
  },

  links: {
    email: "shaznasalman10@gmail.com",
    github: "https://github.com/ShaznaSalman",
    linkedin: "https://www.linkedin.com/in/shaznasalman10",
    resume: ""              // use a version WITHOUT your home address and referees' phone numbers
  },

  // ---------- Categories: the groups on the "All projects" page, in order ----------
  // Every project below has a category that matches one of these ids.
  categories: [
    { id: "data", name: "Data & machine learning" },
    { id: "business", name: "Business systems" },
    { id: "apps", name: "Apps & games" },
    { id: "web", name: "Websites" },
    { id: "algorithms", name: "Algorithms & APIs" },
    { id: "hardware", name: "IoT & robotics" }
  ],

  // ---------- Projects: strongest first ----------
  // featured: true → shown on the homepage (first 3). All get a case-study page.
  projects: [
    {
      slug: "time-to-employment",
      category: "data",
      featured: true,
      name: "Time-to-Employment",
      oneLiner: "Final-year research: a survival-analysis tool that estimates how long IT graduates in Sri Lanka take to find their first job, and explains why.",
      tags: ["Python", "Survival analysis", "PyTorch", "Fairness checks", "API"],
      image: "", imageAlt: "",
      live: "",
      repo: "https://github.com/ShaznaSalman/final-research-employability-survival_COBSCCOMP24.2P019",
      video: "",
      role: "Researcher and developer",
      timeline: "2026 · final-year dissertation",
      team: "Individual dissertation",
      tools: "Python 3.11, PyTorch, uvicorn API, SQLite",
      summary: "A research prototype that estimates how many months graduates with a similar profile took to land their first IT job, shows which profile factors were linked to shorter or longer searches, and lets users try what-if changes.",
      problem: "Final-year IT students and graduates in Sri Lanka have little data on how long the first job search takes, or which parts of their profile shorten it. My dissertation asks whether a survival-analysis framework can predict time-to-employment and explain it, including for graduates who are still searching, whose estimate is based on people who were also still looking at that point.",
      approach: "The model is built on real data: 1,175 graduate survey responses, 245 employer responses and 324 job ads.\n\nA reproducible pipeline (fixed seeds) cleans the data, fits every candidate model on a training set, compares them on validation, refits the chosen model and evaluates it once on the test set. It then fits 200 bootstrap models for uncertainty, runs a fairness check and secondary analyses, and scores an LLM benchmark.\n\nA Python API serves the estimate, the explanation, what-if changes and a comparison of the user's skills with employer requirements. It is decision support only, not a screening tool, and the prediction API does not store profile data.",
      challenge: "",
      outcome: "",
      reflection: ""
    },
    {
      slug: "retinatrace",
      category: "data",
      featured: true,
      name: "RetinaTrace",
      oneLiner: "Five-stage diabetic retinopathy grading from retinal images, with visual explanations, similar-case retrieval and a low-confidence flag.",
      tags: ["TensorFlow", "EfficientNetB3", "Computer vision", "Gradio"],
      image: "images/retinatrace.webp", imageAlt: "RetinaTrace web app with a retinal photo upload area, an analysis button and a notice that it is a research prototype",
      live: "https://retinatrace-cv-coursework-cobsccomp24-2p.onrender.com/",
      repo: "https://github.com/ShaznaSalman/ComputerVision_Coursework_COBSCCOMP24.2P-019",
      video: "",
      extra: [{ label: "Kaggle notebook", url: "https://www.kaggle.com/code/islamicspiritual/diabetic-retinopathy-kagglerun" }],
      role: "Sole developer",
      timeline: "2026 · Computer Vision coursework",
      team: "Individual project",
      tools: "Python, TensorFlow, EfficientNetB3, Gradio, Kaggle",
      summary: "A coursework research prototype that grades diabetic retinopathy into the five ICDR stages, then explains the prediction and retrieves similar past cases. Not for clinical use.",
      problem: "Diabetic retinopathy is the leading cause of preventable blindness among working-age adults. Treatment depends on the stage: early stages need monitoring, advanced stages need urgent specialist care.\n\nThe task was to build and honestly evaluate a five-class staging model on the APTOS 2019 dataset: 3,662 labelled images, where the largest class is about 9.4 times the size of the smallest.",
      approach: "An EfficientNetB3 classifier, trained and evaluated in a Kaggle notebook. The executed run is published, so every reported number can be traced back to it.\n\nAround the classifier sit separate components: embedding-based similar-case retrieval, visual explanations, advisory text, and a threshold-based flag for low-confidence predictions. They are served together in a Gradio web app.",
      challenge: "",
      outcome: "",
      reflection: ""
    },
    {
      slug: "pos-system",
      category: "business",
      featured: true,
      name: "POS System",
      oneLiner: "A point-of-sale system for retail and food businesses: barcode checkout, inventory, purchase orders, refunds, a live kitchen display and reports.",
      tags: ["Next.js 15", "tRPC", "Drizzle ORM", "PostgreSQL", "NextAuth"],
      image: "", imageAlt: "",
      live: "",
      repo: "",   // add the code link here when the repo is ready to share
      video: "",
      role: "Sole developer: design, front end, back end and database",
      timeline: "2026",
      team: "Solo",
      tools: "Next.js 15, tRPC v11, Drizzle ORM, PostgreSQL (Neon), NextAuth, Tailwind",
      summary: "A full point-of-sale system with role-based access: a barcode-ready checkout, inventory and suppliers, purchase orders, refunds, a kitchen display and Excel/PDF reporting.",
      problem: "",
      approach: "Built on Next.js 15 (App Router) with tRPC v11 and Drizzle ORM over serverless PostgreSQL.\n\nRefunds restore stock atomically inside a database transaction. Purchase orders move from Draft to Ordered to Received and add stock when received. USB barcode scanners search and add products by SKU.\n\nNextAuth with bcrypt-hashed passwords and route middleware separate Admin and Cashier access. The kitchen display colour-codes tickets by age (new, over 8 minutes, over 15 minutes) and refreshes every 10 seconds.",
      challenge: "",
      outcome: "",
      reflection: ""
    },
    {
      slug: "ada-degree-monitor",
      category: "apps",
      featured: false,
      name: "ADA Degree Monitor",
      oneLiner: "A study system for my Applied Data Analytics degree: 591 practice questions, 556 flashcards and a fresh exam paper every day.",
      tags: ["JavaScript", "Spaced repetition", "Learning tools"],
      image: "", imageAlt: "",
      live: "",
      repo: "https://github.com/ShaznaSalman/ADA-degree-monitor",
      video: "",
      role: "", timeline: "2026", team: "",
      tools: "HTML, CSS, JavaScript (no build step)",
      summary: "A GitHub-style study guide and progress monitor for Level I of the BSc in Applied Data Analytics at the University of Colombo. It runs from a single page, with no install.",
      problem: "Level I has 15 subjects, each with its own exam date, lectures, past papers and grade rules. The monitor brings them into one place: what is due, where I am weak, and how ready I am for each exam.",
      approach: "Every subject is a milestone due on its exam date, and each lecture, past paper and mock is an issue to close, like a GitHub project. A section only counts as complete when its files are ticked and its quiz is passed at 80% or more.\n\nDaily papers generate numeric questions from new numbers every day (68 question types), with ratings, leagues and streaks to keep the habit going. The 556 flashcards use spaced repetition.",
      challenge: "", outcome: "", reflection: ""
    },
    {
      slug: "smarts-lms",
      category: "business",
      featured: false,
      name: "SMARTS LMS",
      oneLiner: "A learning management system for Pahamune Academic Institute with RFID attendance and machine-learning attendance prediction.",
      tags: ["JavaScript", "RFID", "Machine learning"],
      image: "", imageAlt: "",
      live: "",
      repo: "https://github.com/ShaznaSalman/SMARTS--RFID-Backend",
      video: "",
      role: "", timeline: "Jan – Apr 2025", team: "",
      tools: "JavaScript (backend), RFID, machine learning",
      summary: "A role-based learning management system built for Pahamune Academic Institute, with RFID attendance detection, ML-based attendance prediction and automated report generation.",
      problem: "", approach: "", challenge: "", outcome: "", reflection: ""
    }
  ],

  // ---------- Smaller projects: listed on the "All projects" page ----------
  archive: [
    { category: "web", name: "Crumb Couture", year: "2026", desc: "Cake and wedding studio site with a live cake designer, a wedding planner (countdown, budget, checklist, dessert calculator, mood board) and custom quote requests.", tech: "JavaScript", live: "https://shaznasalman.github.io/crumb-couture/", repo: "https://github.com/ShaznaSalman/crumb-couture", image: "images/crumb-couture.webp", about: "A website for a cake, bakes and wedding studio (a fictional one, made up for this project), built with no framework and no build step.", features: ["Cake studio: choose tiers, flavours, frosting and decorations, and watch the cake redraw with a live price", "A gallery of cakes to start from", "Wedding planner with a countdown, budget tracker, checklist, dessert calculator by number of guests and a colour mood board", "Save designs and send a quote request", "Sparkles, confetti and a custom cursor that all respect reduced-motion settings"] },
    { category: "web", name: "Kitchen Academy", year: "2026", desc: "Interactive cooking school: recipes that explain why each step matters, a serving scaler, cook mode with timers, lessons with quizzes and a shopping list.", tech: "HTML · CSS · JavaScript", live: "https://shaznasalman.github.io/kitchen-academy/", repo: "https://github.com/ShaznaSalman/kitchen-academy", image: "images/kitchen-academy.webp", about: "A vintage, scrapbook-style recipe journal. Each recipe opens as a spiral-bound notebook spread, and every step explains why it matters.", features: ["51 built-in recipes from around the world, with search and filters", "Ingredients scale with servings; every step has a timer and a \"why it works\" note", "Hands-free cook mode that shows one step at a time and can read steps aloud", "Weekly meal planner and a one-click shopping list", "\"What can I cook?\" ranks recipes by what's already in your kitchen", "Over 210 hand-drawn stickers and thirteen drawing styles to decorate pages", "Cooking-school lessons with quizzes, ingredient swaps and unit converters"] },
    { category: "web", name: "Melodia music school", year: "2026", desc: "Music school in the browser: a theory lesson map, ear-training games, a playable piano and guitar, a mic tuner, a metronome and a drum machine, for 8 instruments.", tech: "JavaScript", live: "https://shaznasalman.github.io/melodia-music-school/", repo: "https://github.com/ShaznaSalman/melodia-music-school", about: "An interactive music school that runs entirely in the browser. Every sound is synthesised with the Web Audio API, so there are no audio files.", features: ["Journey map of theory lessons from basics to advanced, with playable examples", "Tuning, lessons, chord charts and songs for 8 instruments", "Ear-training arcade: intervals, chords, scales, progressions and rhythm", "Melody Hero, a falling-notes game played on the keyboard", "Microphone tuner with pitch detection, metronome, drum machine and fretboard", "Graded theory practice in the style of Grades 1–8, with XP, levels and streaks"] },
    { category: "web", name: "Wanderwords", year: "2026", desc: "Travel-themed language app for 23 languages: each lesson is a stop on the way to a host country, and every stop stamps your passport.", tech: "JavaScript · Supabase", live: "https://shaznasalman.github.io/wanderwords/", repo: "https://github.com/ShaznaSalman/wanderwords", about: "A language-learning app where every language has a host to visit. It runs offline as an installable app, with optional cloud sync through Supabase.", features: ["23 languages in five regions, including Sinhala, Tamil, Hindi, Arabic, Japanese and Swahili", "12 stops per language: 95 words and phrases and 23 sentences, with audio and a slow version", "Exercises for meaning, listening, typing, matching, building sentences and speaking aloud", "Spaced-repetition review that brings each word back after 1, 2, 4, 8, 16 and 32 days", "Short conversations, a searchable phrasebook and writing tables for every script", "A passport book with badges, stamps, miles and streaks"] },
    { category: "web", name: "Tidy Day", year: "2026", desc: "Hand-drawn chores app for the whole household: plan chores room by room, take turns, earn stars for treats, and watch dusty things sparkle when they're done.", tech: "JavaScript · Supabase", live: "https://shaznasalman.github.io/Tidy-Day-/", repo: "https://github.com/ShaznaSalman/Tidy-Day-", about: "A shared chores app that works without an account or internet. Signing in shares one live list between everyone in the household.", features: ["Today page showing what needs doing and who it's for, with things in the picture dusty until their chore is done", "Daily, weekly and monthly chores planned room by room", "Turn-taking, so chores rotate fairly between people", "Stars for finished chores that can be swapped for treats", "One live list shared by the household, with database rules that check who is asking", "Works offline and installs on a phone"] },
    { category: "data", name: "Data Insight Studio", year: "2026", desc: "Drop in a CSV to get a data-quality score, column profiles, correlations, SQL, one-click cleaning and plain-English insights, all in the browser.", tech: "JavaScript", live: "https://shaznasalman.github.io/data-insight-studio/", repo: "https://github.com/ShaznaSalman/data-insight-studio", about: "Does the first hour of work on a new dataset in seconds. Everything runs in the browser, so no data leaves your computer.", features: ["Detects column types and profiles every column: missing values, quartiles, skew and outliers", "A data-quality score out of 100", "Plain-English findings on duplicates, gaps, messy labels, correlations and trends", "Correlation matrix, group-by explorer and charts drawn in hand-written SVG", "Run SQL on the loaded file and download the results", "One-click cleaning, then export a Markdown report and the cleaned CSV"] },
    { category: "data", name: "Sri Lanka economy dashboard", year: "2026", desc: "Power BI and Tableau dashboard on Sri Lanka's 2022 crisis and recovery against South Asian neighbours, built on World Bank data (2000–2025) with a Python pipeline and star schema.", tech: "Power BI · Tableau · Python · DAX", live: "", repo: "https://github.com/ShaznaSalman/sri-lanka-economy-dashboard", about: "An interactive dashboard in Power BI and Tableau on how Sri Lanka's economy went from post-war growth to the 2022 default and back, compared with five South Asian neighbours.", features: ["World Bank data for 6 countries, 2000–2025: 11 indicators and 1,694 values", "Python pipeline that fetches the data and builds a star schema", "DAX measures for latest-year KPIs, worst-year lookups and dynamic titles", "Answers which warning signs came first: reserves, the rupee, inflation or remittances", "Shows how far the recovery has gone, including youth unemployment"] },
    { category: "data", name: "Lanka Retail data pipeline", year: "2026", desc: "Nightly data platform for a chain of ten Sri Lankan supermarkets: validated loads into a DuckDB warehouse, dbt models, a revenue forecast, a REST API and a Streamlit dashboard.", tech: "Python · DuckDB · dbt · Airflow · FastAPI · Streamlit", live: "https://lanka-retail-pipeline-bwmfkegbikxv5oyp2pmsps.streamlit.app/", repo: "https://github.com/ShaznaSalman/lanka-retail-pipeline", about: "A production-style data platform. The store sales are simulated and deliberately messy, so the pipeline has real problems to catch; the exchange rates and weather come from real public APIs.", features: ["Extracts daily sales files from 10 stores plus two public APIs, with retries", "Checks every file against data contracts and quarantines bad rows", "DuckDB warehouse in Bronze, Silver and Gold layers, built with 16 dbt models and 58 tests", "Revenue forecast that must beat a baseline in a 13-fold backtest before it is used", "FastAPI with 14 endpoints and a 7-page Streamlit dashboard", "Scheduled nightly by Airflow, with monitoring, alerts and lineage", "Docker, 42 tests and CI on every push"] },
    { category: "business", name: "Accounting app", year: "2026", desc: "Double-entry accounting for Sri Lankan businesses: VAT invoices, bills, bank reconciliation and reports. Works offline.", tech: "Flutter · Dart · PostgreSQL", live: "", repo: "https://github.com/ShaznaSalman/accounting-app", about: "Full double-entry accounting built for Sri Lanka first (LKR, 18% VAT, the IRD tax-invoice format and the April–March tax year), designed to add other countries later.", features: ["Invoices, bills, credit notes, receipts and contacts", "PDF tax invoices and financial reports", "Bank statement import and matching", "Works offline and syncs when back online", "REST API with two-step sign-in, team roles and an immutable ledger in PostgreSQL", "Covered by automated tests, including end-to-end tests at phone and desktop sizes"] },
    { category: "business", name: "Nexora ERP", year: "2026", desc: "Enterprise resource planning: inventory, procurement, sales and finance, with stock tracking and invoicing.", tech: "Java · Spring Boot · React · Firebase", live: "", repo: "https://github.com/ShaznaSalman/nexora-erp", about: "A three-tier ERP with a Spring Boot API, a React front end and Firestore.", features: ["Stock moves automatically when orders ship or purchases arrive, and overselling is refused", "Invoices raised from sales orders, downloadable as PDF", "Low-stock and overdue-invoice email alerts", "Dashboard of sales, stock, invoices and expenses", "Search, sort, paging and CSV export on every module", "Audit log of who changed what, email alerts and file attachments", "Staff, manager and admin roles, with a demo sign-in", "Docker images, CI and a Cloud Run deployment guide"] },
    { category: "business", name: "Nexora CRM", year: "2026", desc: "Customer relationship management: accounts, contacts, leads, deals, campaigns and support tickets.", tech: "Java · Spring Boot · React · Firebase", live: "", repo: "https://github.com/ShaznaSalman/nexora-crm", about: "A three-tier CRM with a Spring Boot API, a React front end and Firestore.", features: ["Convert a lead into an account, contact and opening deal in one step", "Drag-and-drop deal board, with probability set by stage", "PDF pipeline report with a weighted forecast", "Support tickets, with email alerts for urgent ones", "Search, sort, paging and CSV export on every module", "Audit log of who changed what, email alerts and file attachments", "Staff, manager and admin roles, with a demo sign-in", "Docker images, CI and a Cloud Run deployment guide"] },
    { category: "business", name: "Nexora HRM", year: "2026", desc: "Human resource management: employees, departments, attendance, leave, payroll, recruitment and performance reviews.", tech: "Java · Spring Boot · React · Firebase", live: "", repo: "https://github.com/ShaznaSalman/nexora-hrm", about: "A three-tier HR system with a Spring Boot API, a React front end and Firestore.", features: ["Leave approvals counted in working days, with overlap checks and annual balances", "Monthly payroll run with EPF deductions and PDF payslips", "Recruitment and performance reviews", "Dashboard of headcount, payroll cost, leave and open positions", "Search, sort, paging and CSV export on every module", "Audit log of who changed what, email alerts and file attachments", "Staff, manager and admin roles, with a demo sign-in", "Docker images, CI and a Cloud Run deployment guide"] },
    { category: "apps", name: "Verdant", year: "2026", desc: "Plant care app for growing things together: identify a plant from a photo, check a planting spot, and get weather-aware reminders shared with everyone in the garden.", tech: "React · Node.js · Express · Claude API", live: "", repo: "https://github.com/ShaznaSalman/verdant", about: "A mobile-first, installable plant care app. Photos are identified with Claude vision, and every AI feature also has a free built-in version, so the app works without an API key.", features: ["Identify a plant from up to three photos, with a confidence score, lookalikes and a full care profile", "Planting-spot check: a 0–100 score from light, soil, climate and the 7-day forecast, with plants that would thrive there", "Shared gardens with invite codes: everyone gets the reminders and can tick off care", "Reminders that move when rain or a heatwave is coming, sent as push notifications, in-app or by email", "Fern, a garden assistant chat that logs care, adds reminders and answers questions about your plants", "Progress heatmaps, harvest tracking and a sowing calendar worked out from three years of local weather"] },
    { category: "apps", name: "O/L study app", year: "2026", desc: "Revision app for Sri Lankan G.C.E. O/L students: Science and ICT quizzes, past papers, study plans and progress tracking.", tech: "TypeScript · Supabase · Python", live: "", repo: "https://github.com/ShaznaSalman/ol-study-app", about: "A revision app for Sri Lankan G.C.E. O/L students.", features: ["Quick quizzes and past papers, including printable papers", "Study plans and progress tracking", "A leaderboard", "Password-free sign-in by email link or Google", "Installable, and works offline for pages already visited"] },
    { category: "apps", name: "Serenity", year: "2026", desc: "Self-care app for Android and web: prayer times, Quran, routines, workouts, yoga, habits and journaling. Works offline and keeps data on the device.", tech: "Flutter · Dart", live: "", repo: "https://github.com/ShaznaSalman/Serenity", features: ["Prayer times and Quran", "Routines, workouts and yoga", "Habit tracking and journaling", "Works offline and keeps your data on your device"] },
    { category: "apps", name: "Libris", year: "2026", desc: "Digital library for reading books online, on mobile and web.", tech: "Flutter · Dart", live: "", repo: "https://github.com/ShaznaSalman/Libris", about: "A free digital library for Android, iOS and the web, built with Flutter, for browsing and reading public-domain books.", features: ["Instant search over 78,000+ books, by 27 genres, 19 themes and 6 eras", "Reader with page colours, fonts, chapters, bookmarks and find-in-book", "Shelves for reading, want to read, finished, favourites and offline", "Upload your own PDFs", "Library cards that sync shelves and progress across devices", "A separate librarian portal for uploads, reader reports and takedowns"] },
    { category: "apps", name: "Workshop", year: "2026", desc: "A simple app for keeping track of ideas and projects in one place.", tech: "Node.js · JavaScript", live: "", repo: "https://github.com/ShaznaSalman/Workshop", about: "A private app for keeping ideas and projects in one place: concept, uses, progress and gaps. It runs only on your own computer and sends nothing to the internet.", features: ["Checks each project folder for when you last worked on it and whether it's on GitHub", "Warns if private settings files were saved to git", "Keeps a daily backup of your data"] },
    { category: "data", name: "Sign language detector", year: "2023", desc: "CNN that recognises American Sign Language gestures.", tech: "Python · deep learning", live: "", repo: "https://github.com/ShaznaSalman/Sign-Language-detector" },
    { category: "business", name: "Islamic investment app", year: "2026", desc: "Manages Shariah-compliant investments, with owner and recipient dashboards, repayment tracking and PDF/Excel exports.", tech: "TypeScript · Prisma", live: "", repo: "https://github.com/ShaznaSalman/islamic_investment_app", about: "Shariah-compliant investment management for Mudarabah, Musharakah, Qard Hassan and Murabahah.", features: ["Owner and recipient logins with role-based dashboards", "Investment creation, repayment tracking, documents and notifications", "Profit-share, projected-return, purification and Murabahah instalment calculators", "PDF and Excel report exports"] },
    { category: "business", name: "Medical lab system", year: "2024", desc: "Lab management system built in a team. I worked on login, signup, admin features and testing.", tech: "React · Node.js · Firebase", live: "", repo: "" },
    { category: "apps", name: "Lumine", year: "2026", desc: "Personal wellness app with study, money, workout and journal trackers.", tech: "React · Vite · Firebase", live: "", repo: "https://github.com/ShaznaSalman/Lumine", features: ["Study, money, workout and journal trackers", "Sign-in, with each user able to see only their own data", "Installable, and works offline"] },
    { category: "apps", name: "Square color game", year: "2026", desc: "iOS game with colour-matching and memory modes.", tech: "Swift · SwiftUI", live: "", repo: "https://github.com/ShaznaSalman/Square_color_game" },
    { category: "apps", name: "Stellar Sync", year: "2024", desc: "Secure chat app with end-to-end encryption and real-time notifications.", tech: "Spring Boot · MongoDB", live: "", repo: "https://github.com/ShaznaSalman/Chat-App--Stellar-Sync" },
    { category: "apps", name: "Music player", year: "2024", desc: "Desktop music player written in Python.", tech: "Python · Tkinter", live: "", repo: "https://github.com/ShaznaSalman/Music-Player" },
    { category: "web", name: "Zenithward", year: "2026", desc: "Astronomy and astrophotography site with a gallery, learning paths and interactive tools.", tech: "Astro", live: "https://zenithward.netlify.app/", repo: "https://github.com/ShaznaSalman/Zenithward", about: "An astronomy and astrophotography website, built with Astro so it is static and fast.", features: ["Gallery of space images", "Blog with observing logs", "Learning paths", "Interactive tools such as an exposure calculator"] },
    { category: "web", name: "Cottage website", year: "2024", desc: "Site for three cottages with amenities, locations and a 360° virtual tour.", tech: "JavaScript · HTML · CSS", live: "https://shaznasalman.github.io/Cottage-Site/", repo: "https://github.com/ShaznaSalman/Cottage-Site", image: "images/cottage-site.webp" },
    { category: "web", name: "WPL Hardware", year: "2023", desc: "Store website with an interactive cart, animations and WhatsApp ordering.", tech: "PHP", live: "", repo: "https://github.com/ShaznaSalman/WPL-WEB-PROJECT---PHP" },
    { category: "algorithms", name: "Route optimizer", year: "2026", desc: "Compares Dijkstra, A* and Bellman-Ford, each written from scratch, on networks of up to 200 points.", tech: "TypeScript · React · MySQL", live: "", repo: "https://github.com/ShaznaSalman/PDSA_task1_26.1", about: "Coursework for an intelligent decision-support system: finding efficient routes through a transport network.", features: ["Dijkstra, A* and Bellman-Ford, each written from scratch", "Data structures also written from scratch", "Three sample networks stored in MySQL"] },
    { category: "algorithms", name: "Resource allocator", year: "2026", desc: "Solves the knapsack problem three ways: dynamic programming, greedy and genetic algorithms.", tech: "TypeScript · React · MySQL", live: "", repo: "https://github.com/ShaznaSalman/PDSA_task2_26.1", about: "Coursework for Programming and Data Structures for AI: a full-stack app for the 0/1 knapsack resource-allocation problem.", features: ["Dynamic programming, greedy and genetic algorithm solutions", "Compares the three approaches side by side"] },
    { category: "algorithms", name: "Recipe portal API", year: "2024", desc: "Back end for recipes, categories, comments, ratings and users.", tech: "Java · Spring", live: "", repo: "https://github.com/ShaznaSalman/Recipe-Portal-API" },
    { category: "hardware", name: "EcoSort", year: "2024", desc: "IoT bin that separates wet and dry waste and alerts users by email and app when full.", tech: "IoT · real-time database", live: "", repo: "" },
    { category: "hardware", name: "DeliBot", year: "2024", desc: "Indoor food-delivery robot with image-recognition navigation, controlled from a web app over Wi-Fi.", tech: "Arduino · C++", live: "", repo: "" }
  ],

  // ---------- Skills: max 8, each with where you used it ----------
  skills: [
    { name: "TypeScript & Next.js", context: "POS system on Next.js 15, tRPC and Drizzle" },
    { name: "React & Node.js", context: "Full-stack work at Unicat and MountainOrg; medical lab system" },
    { name: "Java & Spring Boot", context: "Stellar Sync chat app; microservices at MountainOrg" },
    { name: "Python & ML", context: "Survival-analysis research; EfficientNetB3 retinopathy model" },
    { name: "SQL & NoSQL", context: "PostgreSQL, MySQL, SQLite, MongoDB, Firebase across projects" },
    { name: "Team leadership", context: "Led the dev team at MountainOrg: planning, code reviews, testing" }
  ],

  // ---------- Badges: name and colour (icons come from assets/tech-icons.js) ----------
  tech: [
    ["JavaScript", "#f0db4f"], ["TypeScript", "#007acc"], ["React", "#61dbfb"], ["Next.js", "#000000"], ["Node.js", "#3c873a"], ["Express.js", "#000000"],
    ["HTML5", "#e34f26"], ["CSS3", "#1572b6"], ["Tailwind CSS", "#092749"], ["Bootstrap", "#563d7c"], ["Python", "#3776ab"], ["TensorFlow", "#ff6f00"],
    ["Keras", "#d00000"], ["PyTorch", "#ee4c2c"], ["NumPy", "#013243"], ["pandas", "#150458"], ["scikit-learn", "#f7931e"], ["Java", "#007396"],
    ["Spring Boot", "#6db33f"], ["Kotlin", "#0095d5"], ["C#", "#239120"], ["C++", "#00599c"], ["PHP", "#777bb4"], ["Laravel", "#ff2d20"],
    ["jQuery", "#0769ad"], ["WordPress", "#21759b"], ["MySQL", "#4479a1"], ["PostgreSQL", "#336791"], ["MongoDB", "#4ea94b"], ["SQL Server", "#cc2927"],
    ["Oracle", "#f80000"], ["Arduino", "#00979d"], ["Git", "#f05032"], ["Postman", "#ff6c37"]
  ],

  // ---------- Statistics: real figures only. The project count is worked out by the site ----------
  stats: {
    numbers: [["47", "public GitHub repos"], ["1,175", "survey responses in my research"]],
    languages: [
      ["Python", 32, "#3776ab"], ["TypeScript", 23, "#3178c6"], ["JavaScript", 14, "#f0db4f"], ["Dart", 14, "#00b4ab"],
      ["PHP", 5, "#777bb4"], ["Astro", 3, "#ff5d01"], ["SQL", 3, "#ff6fae"], ["CSS", 2, "#9d8cff"]
    ],
    note: "Share of code in my public GitHub repos, notebooks not counted. December 2026."
  },

  // ---------- Deep lane: the human layer ----------
  about: {
    intro: "I'm a software engineer from Kurunegala, Sri Lanka. I've led a development team, taught programming labs, and I'm now reading for two degrees at once: Computing and Applied Data Analytics.",
    paragraphs: [
      "I'm a software engineer from Kurunegala, Sri Lanka. I build full-stack software and machine-learning models.",
      "I started in support at Ascension Holdings, testing products and writing up the bugs users hit. Then came a full-stack internship at Unicat Solutions, and from October 2024 I was a software engineer and team lead at MountainOrg, building front- and back-end features on a microservices architecture and running code reviews. In 2025 I also taught hands-on programming labs at NIBM.",
      "Right now I'm reading for a BSc (Hons) in Computing with Coventry University and a BSc in Applied Data Analytics at the University of Colombo. My final-year research looks at how long IT graduates in Sri Lanka take to find their first job, and why."
    ],
    from: "Kurunegala, Sri Lanka",
    caresAbout: "",
    learning: "Applied data analytics and survival analysis",
    detail: "Gold medalist, Diploma in Software Engineering (NIBM)",
    photo: "",
    photoAlt: "",
    // Beyond the code: your hobbies and interests (shown on the About page). Add as many as you like.
    hobbies: [
      { name: "", note: "" },   // e.g. { name: "Astrophotography", note: "one line on what you love about it" }
      { name: "", note: "" },
      { name: "", note: "" }
    ]
  },

  // ---------- Work history: used by the professional and academic versions ----------
  experience: [
    { role: "Software Engineer / Team Lead", place: "MountainOrg", dates: "Oct 2024 – Jan 2026",
      points: [
        "Led the development team and coordinated tasks so work was delivered on time.",
        "Designed and built front-end and back-end features on a microservices architecture.",
        "Integrated APIs, implemented business logic and designed user interfaces.",
        "Ran testing and code reviews to keep the application reliable and fast."
      ] },
    { role: "IT Instructor", place: "National Institute of Business Management (NIBM)", dates: "Apr – Oct 2025",
      points: [
        "Ran hands-on practical sessions on software development and core programming concepts.",
        "Guided students as they built their own applications, and gave technical support in labs."
      ] },
    { role: "Full Stack Developer Intern", place: "Unicat Solutions", dates: "Jul 2024 – Jan 2025",
      points: [
        "Handled front-end and back-end development: coding, testing and improving web applications with the team."
      ] },
    { role: "Support Intern", place: "Ascension Holdings", dates: "Sep 2023 – Jun 2024",
      points: [
        "Ran user testing, found end-user bugs and wrote tickets and reports that improved the product."
      ] }
  ],

  // ---------- Professional version (work/): for industry jobs ----------
  professional: {
    headline: "Software engineer: full-stack and machine learning",
    summary: "I've led a development team at MountainOrg, building front- and back-end features on a microservices architecture and running code reviews. I'm reading for a BSc (Hons) in Computing and a BSc in Applied Data Analytics, and my research uses survival analysis on 1,175 real survey responses.",
    projects: ["pos-system", "time-to-employment", "retinatrace", "smarts-lms"],   // project slugs, in order
    alsoUsed: "C#, C++, PHP, Linux, Bootstrap, jQuery, PL/SQL, Firebase"
  },

  // ---------- Academic version (academic/): for teaching and lecturing applications ----------
  academic: {
    title: "Teaching & research",
    role: "Software engineer and IT instructor",
    areas: ["Survival analysis", "Graduate employability", "Explainable machine learning", "Medical image analysis"],
    intro: "I'm a software engineer who teaches. I've run hands-on programming labs at NIBM, and my current research looks at how long IT graduates in Sri Lanka take to find their first job.",
    teaching: [
      { role: "IT Instructor", place: "National Institute of Business Management (NIBM)", dates: "Apr – Oct 2025",
        points: [
          "Ran hands-on practical sessions on software development and core programming concepts.",
          "Guided students as they built their own applications.",
          "Gave technical support during labs and academic activities."
        ] }
    ],
    philosophy: "",         // how you teach, in your own words: 3-5 sentences, with one real moment from your labs
    subjects: [
      { name: "Programming fundamentals", proof: "Taught in practical labs at NIBM" },
      { name: "Data structures & algorithms", proof: "Dijkstra, A*, Bellman-Ford and knapsack solvers written from scratch" },
      { name: "Web development", proof: "Full-stack work at Unicat Solutions and MountainOrg" },
      { name: "Databases", proof: "PostgreSQL, MySQL, SQLite and MongoDB across my projects" },
      { name: "Machine learning", proof: "Survival-analysis research and a retinal image classifier" },
      { name: "Software engineering practice", proof: "Led a development team: planning, testing and code reviews" }
    ],
    research: ["time-to-employment", "retinatrace"],      // project slugs
    tools: ["ada-degree-monitor", "smarts-lms"],          // learning tools you've built (project slugs)
    education: [
      { name: "BSc (Hons) in Computing", place: "Coventry University", note: "Reading" },
      { name: "BSc in Applied Data Analytics", place: "University of Colombo, Faculty of Science", note: "Reading" },
      { name: "Higher National Diploma in Software Engineering", place: "NIBM", note: "Distinction" },
      { name: "Diploma in Software Engineering", place: "NIBM", note: "Gold medalist, Distinction" }
    ],
    languages: "English (fluent), Sinhala (fluent), Tamil (conversational)",
    contact: { heading: "Let's talk about teaching.", text: "I'm open to teaching and lecturing roles. References are available on request." }
  },

  now: {
    updated: "December 2026",
    items: [
      "Reading for a BSc (Hons) in Computing, Coventry University (via NIBM)",
      "Level I of the BSc in Applied Data Analytics, University of Colombo",
      ""
    ]
  },

  contact: {
    heading: "Let's build something useful.",
    text: "I'm open to software engineering roles."
  },

  notFound: {
    headline: "This gear isn't connected to anything.",
    message: "The page you wanted has slipped out of the drivetrain. Head back and pick another route."
  },

  footerLine: "Shazna Salman · Kurunegala, Sri Lanka"
};
