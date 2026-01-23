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
  ],
};
