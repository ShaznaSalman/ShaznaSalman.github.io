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
};
