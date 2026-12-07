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
    { category: "data", name: "Sign language detector", year: "2023", desc: "CNN that recognises American Sign Language gestures.", tech: "Python · deep learning", live: "", repo: "https://github.com/ShaznaSalman/Sign-Language-detector" },
    { category: "business", name: "Islamic investment app", year: "2026", desc: "Manages Shariah-compliant investments, with owner and recipient dashboards, repayment tracking and PDF/Excel exports.", tech: "TypeScript · Prisma", live: "", repo: "https://github.com/ShaznaSalman/islamic_investment_app" },
    { category: "business", name: "Medical lab system", year: "2024", desc: "Lab management system built in a team. I worked on login, signup, admin features and testing.", tech: "React · Node.js · Firebase", live: "", repo: "" },
    { category: "apps", name: "Lumine", year: "2026", desc: "Personal wellness app with study, money, workout and journal trackers.", tech: "React · Firebase", live: "", repo: "https://github.com/ShaznaSalman/Lumine" },
    { category: "apps", name: "Square color game", year: "2026", desc: "iOS game with colour-matching and memory modes.", tech: "Swift · SwiftUI", live: "", repo: "https://github.com/ShaznaSalman/Square_color_game" },
    { category: "apps", name: "Stellar Sync", year: "2024", desc: "Secure chat app with end-to-end encryption and real-time notifications.", tech: "Spring Boot · MongoDB", live: "", repo: "https://github.com/ShaznaSalman/Chat-App--Stellar-Sync" },
    { category: "apps", name: "Music player", year: "2024", desc: "Desktop music player written in Python.", tech: "Python · Tkinter", live: "", repo: "https://github.com/ShaznaSalman/Music-Player" },
    { category: "web", name: "Zenithward", year: "2026", desc: "Astronomy and astrophotography site with a gallery, learning paths and interactive tools.", tech: "Astro", live: "", repo: "https://github.com/ShaznaSalman/Zenithward" },
    { category: "web", name: "Cottage website", year: "2024", desc: "Site for three cottages with amenities, locations and a 360° virtual tour.", tech: "JavaScript · HTML · CSS", live: "https://shaznasalman.github.io/Cottage-Site/", repo: "https://github.com/ShaznaSalman/Cottage-Site" },
    { category: "web", name: "WPL Hardware", year: "2023", desc: "Store website with an interactive cart, animations and WhatsApp ordering.", tech: "PHP", live: "", repo: "https://github.com/ShaznaSalman/WPL-WEB-PROJECT---PHP" },
    { category: "algorithms", name: "Route optimizer", year: "2026", desc: "Compares Dijkstra, A* and Bellman-Ford, each written from scratch, on networks of up to 200 points.", tech: "TypeScript · React · MySQL", live: "", repo: "https://github.com/ShaznaSalman/PDSA_task1_26.1" },
    { category: "algorithms", name: "Resource allocator", year: "2026", desc: "Solves the knapsack problem three ways: dynamic programming, greedy and genetic algorithms.", tech: "TypeScript · React · MySQL", live: "", repo: "https://github.com/ShaznaSalman/PDSA_task2_26.1" },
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
    numbers: [["41", "public GitHub repos"], ["1,175", "survey responses in my research"]],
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
