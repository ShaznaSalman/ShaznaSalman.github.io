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
};
