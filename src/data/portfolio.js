// ============================================================
// portfolio.js — Replace this content with your own details
// ============================================================

export const personal = {
  name: "Mohamed Zakaria",
  title: "Software Quality Engineer",
  bio: "Ensuring digital products work flawlessly — from banking APIs and financial migrations to mobile applications. Triple ISTQB certified, precision-driven, detail-obsessed.",
  location: "Maadi, Egypt",
  email: "mohamed.zakaria.hussen0@gmail.com",
  phone: "+20 114 456 8702",
  linkedin: "https://www.linkedin.com/in/mohamed-zakaria-9a088b1b4/",
  github: "https://github.com/mohamedzakaariaa",
  stats: [
    { num: "3+", label: "Years Testing" },
    { num: "3×", label: "ISTQB Certified" },
    { num: "4", label: "Major Projects" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a Software Quality Engineer specializing in banking API services, financial system integrations, and mobile application testing. My work bridges technical precision with business impact — ensuring that every API call, database transaction, and mobile user flow works exactly as intended.",
    "With experience at Inspire for Solutions Development, Bank NXT, and Pleny, I've validated mission-critical financial flows, performed enterprise migration testing, and built automation frameworks that increase coverage while reducing manual overhead.",
    "I thrive in Agile environments, collaborating closely with developers, business analysts, and stakeholders to ship releases with confidence.",
  ],
  certifications: [
    { badge: "ISTQB", name: "Certified Tester Foundation Level (CTFL v4)", issuer: "ITIDA · Code: 250327011" },
    { badge: "ISTQB", name: "Certified Tester — Mobile Application Testing", issuer: "ITIDA · Code: 250730026" },
    { badge: "ISTQB", name: "Certified Tester — Performance Testing", issuer: "ITIDA · Code: 251113001" },
  ],
};

export const skills = [
  {
    icon: "🔌",
    group: "API & Services",
    tags: ["Postman", "SoapUI", "RestAssured", "JSON", "XML"],
  },
  {
    icon: "🤖",
    group: "Automation",
    tags: ["Selenium WebDriver", "Cypress", "Playwright", "Cucumber", "TestNG", "JUnit5"],
  },
  {
    icon: "⚡",
    group: "Performance",
    tags: ["Apache JMeter", "Load Testing", "Stress Testing", "Spike Testing", "SLA Analysis"],
  },
  {
    icon: "📱",
    group: "Mobile Testing",
    tags: ["iOS Testing", "Android", "Figma QA", "Pulse", "Cross-device"],
  },
  {
    icon: "🏦",
    group: "Banking & BPM",
    tags: ["BPM Workflows", "T24 Integration", "Maker-Checker", "UAT", "Supplier Management", "Cheque Management"],
  },
  {
    icon: "🐛",
    group: "Defect & Monitoring",
    tags: ["Jira", "Xray", "ClickUp", "Datadog", "Sentry", "Trello"],
  },
  {
    icon: "💻",
    group: "Languages & DB",
    tags: ["Java", "JavaScript", "TypeScript", "Python", "SQL", "Git"],
  },
];

export const projects = [
  {
    id: 1,
    company: "Inspire for Solutions Dev",
    category: "Enterprise Migration",
    title: "ACE Migration Services",
    description:
      "Led testing for a high-stakes enterprise migration from IBM Integration Bus (IIB) to App Connect Enterprise (ACE). Validated 11 critical service flows including GPI, Fawry, SMS, Calypso, Vasco, IPN, MQ, HTTP, File, and Scheduler — ensuring zero data loss and full schema integrity.",
    stack: ["IBM IIB → ACE", "Database Validation", "Jira + Xray", "API Testing", "Stored Procedures"],
    github: null,
    demo: null,
    bgFrom: "#0d4a3e",
    bgTo: "#1a6b5a",
    logoText: "Faisal Islamic Bank",
    image: "/images/projects/faisal-bank.jpeg",
    restricted: true,
  },
  {
    id: 2,
    company: "Bank NXT",
    category: "Banking API",
    title: "Banking API Services — Bank NXT",
    description:
      "Designed and executed comprehensive test suites for banking API services covering functionality, security, and performance. Built Postman automation scripts with JSON data files to increase repeatability and coverage velocity, collaborating directly with developers to align service behavior with business requirements.",
    stack: ["Postman", "REST API", "JSON Automation", "Security Testing", "Performance"],
    github: "https://github.com/mohamedzakaariaa",
    demo: null,
    bgFrom: "#0f172a",
    bgTo: "#1e3a5f",
    logoText: "Bank NXT",
    image: "/images/projects/bank-nxt.jpeg",
    restricted: true,
  },
  {
    id: 3,
    company: "Bank NXT",
    category: "BPM & T24 Integration",
    title: "Banking BPM Services",
    description:
      "Tested end-to-end BPM workflows for Supplier Management and Cheque Management modules. Covered maker-checker approvals, cheque withdrawal requests, returned cases, cancellation rules, and full status transitions. Validated T24 integrations for account search, customer/account validation, payment initiation, and transaction processing. Supported UAT sessions with business users.",
    stack: ["BPM Workflows", "T24 Integration", "UAT", "Maker-Checker", "Jira + Xray", "Manual Testing"],
    github: null,
    demo: null,
    bgFrom: "#1e3a5f",
    bgTo: "#2563eb",
    logoText: "Bank NXT · BPM",
    image: "/images/projects/bank-nxt.jpeg",
    restricted: true,
  },
  {
    id: 4,
    company: "Pleny",
    category: "Mobile Application",
    title: "Pleny — Mobile App QA",
    description:
      "Part-time QA engineer for a mobile application. Tested iOS/Android features against Figma design specs, wrote test cases for all mobile user flows, and performed functional, UI/UX, regression, and API testing. Monitored live errors via Datadog and Sentry with full bug lifecycle tracking in ClickUp.",
    stack: ["iOS/Android", "Figma QA", "Postman", "Datadog", "Sentry", "ClickUp"],
    github: "https://github.com/mohamedzakaariaa",
    demo: null,
    bgFrom: "#7c3aed",
    bgTo: "#a855f7",
    logoText: "Pleny",
    restricted: false,
  },
];

export const experience = [
  {
    company: "Inspire for Solutions Development",
    type: "Full-time",
    role: "Software Quality Engineer",
    period: "Nov 2024 — Present",
    location: "Cairo, Egypt",
    projects: [
      {
        name: "ACE Migration Services — Faisal International Bank (FIB)",
        bullets: [
          "Participated in ACE migration testing from IBM IIB to App Connect Enterprise",
          "Manual testing of modules: GPI, Fawry, SMS, Generic Services, Calypso, IPN, Vasco, and IPN Preauth across MQ, HTTP, File, and Scheduler types",
          "Focused on validating all possible scenarios and edge cases",
          "Database validation ensuring every API request was accurately reflected in the database",
          "Verified database schema, data integrity, and stored procedures functionality",
          "Logged and tracked issues using Jira with Xray tool",
        ],
      },
      {
        name: "Banking API Services — Bank NXT",
        bullets: [
          "Wrote comprehensive test cases to validate functionality, performance, and security of various services",
          "Conducted extensive manual testing of web services and APIs against business requirements and specifications",
          "Developed automated test scripts using Postman to validate API requests and responses",
          "Created JSON data files to reduce manual testing time and increase test coverage",
          "Database validation for schema integrity and stored procedures",
          "Collaborated with Business Analysts and Developers to align system behavior with business expectations",
        ],
      },
    ],
  },
  {
    company: "Pleny",
    type: "Part-time",
    role: "Software Quality Engineer — Mobile",
    period: "Sep 2025 — Present",
    location: "Remote",
    bullets: [
      "Testing mobile application functionality against Figma design specifications",
      "Writing detailed test cases and performing manual testing for mobile features and user flows",
      "Testing backend APIs using Postman to validate responses and data handling",
      "Using Pulse for mobile testing and monitoring application behavior",
      "Monitoring errors and performance issues using Datadog and Sentry",
      "Reporting and tracking bugs using ClickUp, documenting issues until resolution",
    ],
  },
  {
    company: "Uniparticle",
    type: "Internship",
    role: "Front End Engineer Intern",
    period: "Sep 2022 — Jun 2023",
    location: "Cairo, Egypt",
    bullets: [
      "Worked as a Frontend Engineer intern using React and React Native",
      "Gained hands-on experience in modern frontend technologies while contributing to projects",
      "Learned best practices in development through mentorship from senior developers",
      "Contributed to graduation project with guidance from company mentors",
    ],
  },
];

export const available = [
  "Banking QA",
  "API Testing",
  "Mobile Testing",
  "Automation",
  "Performance Testing",
];
