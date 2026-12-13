export const projects = [
  {
    id: "iq-plus-plus",
    title: "IQ++",
    subtitle: "A little challenge. A sharper mind.",
    category: "Full stack",
    discipline: "Telegram-first logical thinking & coding",
    accent: "#bba4ff",
    summary:
      "A Telegram-first learning system delivering daily brain-teasers, maths puzzles, and coding challenges. A React learner experience connects authentication, a Python / Flask backend, scheduled bot delivery, and progress workflows to make consistent practice easier.",
    technologies: ["React", "Python", "Flask", "PostgreSQL", "Telegram"],
    live: "https://iq-plus-plus.vercel.app",
    private: true,
    challenge:
      "Make consistent problem-solving practice approachable, with a connected web experience and scheduled learning interactions.",
    approach:
      "The application combines protected React routes with a Python backend and a Telegram bot. Scheduled delivery and onboarding workflows support the learning experience beyond the browser.",
    highlights: [
      "Protected learner dashboard and authentication",
      "Scheduled Telegram learning interactions",
      "Database-backed progress and delivery workflows",
    ],
    architecture: [
      "React experience",
      "Flask API",
      "PostgreSQL",
      "Telegram bot",
    ],
    note: "A personal learning-platform project. Source repository is private.",
  },
  {
    id: "campusfind",
    title: "CampusFind",
    subtitle: "Lost on campus. Found together.",
    category: "Full stack",
    discipline: "Campus utility",
    accent: "#93d6ad",
    summary:
      "A campus lost-and-found platform that brings scattered student reports into one searchable place. Lost and found posts, rule-based matching, notifications, and ownership-confirmation workflows help students reconnect with their belongings.",
    technologies: ["React", "Spring Boot", "PostgreSQL", "JWT"],
    live: "https://campusfind-vamsi313.onrender.com",
    private: true,
    challenge:
      "Lost-and-found reports are easily scattered across messages and notice boards. Students need a searchable place to report items and find possible matches.",
    approach:
      "A React interface connects to a secured Spring Boot API and PostgreSQL. Rule-based matching compares category, location, and meaningful description words, then notifies both students when a possible match is found.",
    highlights: [
      "Lost and found reports with optional photos",
      "Search, category filters, and personal post management",
      "Explainable matching, notifications, and resolution tracking",
    ],
    architecture: [
      "React + Axios",
      "Spring Security / JWT",
      "Matching service",
      "PostgreSQL",
    ],
    note: "Matching uses transparent rules rather than AI. Students still confirm ownership. The live demo may take a moment to wake up.",
  },
  {
    id: "yatra-guard",
    title: "YatraGuard",
    subtitle: "Safer journeys. Thoughtful technology.",
    category: "Mobile & AI",
    discipline: "AI-assisted pilgrimage & crowd safety",
    accent: "#e8b57e",
    summary:
      "An AI-assisted pilgrimage safety and crowd-management platform designed for destinations and gatherings such as Tirumala and Kumbh Mela. It connects crowd-density awareness, safer-route planning, family coordination, and SOS workflows to help organizers address crowd build-up and stampede risks.",
    technologies: ["React Native", "Expo", "TypeScript", "Gemini"],
    code: "https://github.com/vamsi313/YATRA-GUARD-SIH",
    challenge:
      "Large pilgrimage destinations and mass gatherings such as Tirumala and Kumbh Mela face changing crowd density, congested approach routes, separated families, and emergencies. Pilgrims and authorities need a shared picture before crowd build-up escalates.",
    approach:
      "Designed a dual-mode Expo / React Native application for pilgrims and authorities. Its workflows cover destination-aware crowd views, congestion alerts, safer-route alternatives, family coordination, and emergency SOS. A Gemini-powered pilgrimage assistant adds contextual guidance, while command-view concepts support preventive crowd-management decisions.",
    highlights: [
      "Pilgrim and authority views for pilgrimage and mass-gathering contexts",
      "Crowd-density awareness, safer-route alternatives, and family coordination",
      "Gemini pilgrimage guidance, congestion alerts, and emergency SOS workflows",
    ],
    architecture: [
      "Expo / React Native",
      "Typed routes",
      "React Context",
      "Gemini integration",
    ],
    note: "The project’s objective is to support safer pilgrimage and stampede-risk prevention. The current portfolio interface uses simulated destination and crowd data; it does not claim validated prediction, operational deployment, or guaranteed incident prevention.",
  },
  {
    id: "japa-track",
    title: "Japa Track",
    subtitle: "Making consistency visible.",
    category: "Data & dashboards",
    discipline: "ISKCON Vijayawada · University chanting analytics",
    accent: "#dbbd80",
    summary:
      "Developed for ISKCON Vijayawada to track Hare Krishna maha-mantra chanting across participating universities, including KLU, VIT, and SRM AP. Japa Track turns coordinator-maintained reports into a clear view of collective progress toward the Hari Nama Japa Yagna campaign goal.",
    technologies: ["React", "Google Sheets", "Recharts", "jsPDF"],
    live: "https://japa-track.vercel.app",
    private: true,
    challenge:
      "ISKCON Vijayawada’s Hari Nama Japa Yagna brings together students from multiple universities. Coordinators need one dependable view of daily chanting submissions, college contributions, campaign momentum, and the collective 100-crore holy-name goal.",
    approach:
      "Built a React dashboard around coordinator-maintained Google Sheets data. The interface aggregates chanting counts, supports university and date-based exploration, visualizes daily and weekly trends with Recharts, and produces downloadable PDF summaries for reporting and coordination.",
    highlights: [
      "University-wise chanting counts, date filters, and contribution tracking",
      "Daily and weekly trends, student search, and college leaderboards",
      "Campaign-goal progress, refresh controls, and downloadable PDF reports",
    ],
    architecture: [
      "Google Sheets data",
      "React data hooks",
      "Recharts views",
      "PDF reporting",
    ],
    note: "Built for ISKCON Vijayawada / Hare Krishna Gokula Kshetram’s Hari Nama Japa Yagna. The interactive portfolio preview uses illustrative trends and displays no personal participant records. The 100-crore figure is the campaign goal, not a claimed achievement.",
  },
  {
    id: "career-gateway",
    title: "Career Gateway",
    subtitle: "Better direction begins with discovery.",
    category: "Full stack",
    discipline: "Career guidance",
    accent: "#8ccfdf",
    summary:
      "A full-stack career-guidance platform helping students connect their skills and interests with possible career paths. Assessments, recommendations, and learning resources sit behind authenticated, role-aware React and Spring Boot workflows.",
    technologies: ["React", "Spring Boot", "Spring Security", "MySQL"],
    code: "https://github.com/vamsi313/Career-Gateway",
    challenge:
      "Students need an organized way to explore career paths that fit their skills and interests, with relevant learning resources in one place.",
    approach:
      "A full-stack application connects a React frontend to Spring Boot REST APIs. Spring Security and JWT provide authentication and role-based access, while MySQL stores assessments and resources.",
    highlights: [
      "Skill- and interest-based career exploration",
      "Authentication and role-based authorization",
      "Assessment, recommendation, and resource APIs",
    ],
    architecture: [
      "React interface",
      "Spring Security / JWT",
      "Spring Boot APIs",
      "MySQL",
    ],
  },
  {
    id: "quicklink",
    title: "QuickLink",
    subtitle: "Small links. A considered backend.",
    category: "Full stack",
    discipline: "URL shortening service",
    accent: "#9aaefa",
    summary:
      "A URL shortener with Spring Boot APIs, PostgreSQL persistence, and Redis caching for efficient link retrieval and redirection.",
    technologies: ["Spring Boot", "React", "PostgreSQL", "Redis"],
    code: "https://github.com/vamsi313/url-shortner-project",
    challenge:
      "Generating short links is one part of the problem. Redirecting them efficiently needs a considered data-access path.",
    approach:
      "A React frontend calls Spring Boot APIs to create compact URLs. PostgreSQL provides persistence and Redis caches URL lookups to reduce repeated database access.",
    highlights: [
      "Compact URL creation and redirection",
      "REST API and React frontend integration",
      "Redis caching alongside PostgreSQL persistence",
    ],
    architecture: [
      "React interface",
      "Spring Boot API",
      "Redis cache",
      "PostgreSQL",
    ],
  },
  {
    id: "reviewshield",
    title: "ReviewShield AI",
    subtitle: "Reading between the five stars.",
    category: "Mobile & AI",
    discipline: "NLP / Machine learning",
    inProgress: true,
    accent: "#79d8bc",
    summary:
      "An ongoing NLP project exploring text classification to flag potentially fake product reviews and make predictions easier to understand.",
    technologies: ["Python", "NLP", "Scikit-learn", "Flask"],
    challenge:
      "Product reviews can be misleading. Text classification offers a way to surface patterns that deserve a closer look.",
    approach:
      "The project explores NLP preprocessing and machine-learning classification, with a planned Flask and React interface for submitting reviews and visualizing predictions.",
    highlights: [
      "Text analysis and classification exploration",
      "Python and Scikit-learn workflow",
      "Flask / React review-analysis interface in development",
    ],
    architecture: [
      "Review text",
      "NLP processing",
      "Classification",
      "Results interface",
    ],
    note: "Work in progress. Predictions are experimental signals, not proof that a review is fraudulent.",
  },
];

export const projectCategories = [
  "All work",
  "Full stack",
  "Mobile & AI",
  "Data & dashboards",
];
