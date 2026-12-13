// Portfolio content is backed by the résumé, public project records and contribution history.

export type Link = {
  label: string;
  href: string;
  /** Set to false to keep a link off the public page. */
  enabled: boolean;
};

export const projectCategories = ["Full stack", "AI", "Games", "Data", "Security", "Tools"] as const;

// The order here matches the 20px tiles in public/sprites.png.
export const tiles = [
  "folder", "trophy", "face", "star", "sun", "car", "pad", "bot", "fox", "tickets", "letter",
  "noir", "food", "chart", "graph", "terminal", "lock", "map", "bug",
  "people", "bank", "heart", "pencil", "windows", "leaf",
] as const;

export type Project = {
  title: string;
  icon: typeof tiles[number];
  highlight?: { cover: string; text: string };
  category: (typeof projectCategories)[number];
  context: string;
  date?: string;
  summary: string;
  points: string[];
  stack: string[];
  links: Link[];
  image?: { src: string; alt: string; width: number; height: number };
};

type Hackathon = {
  title: string;
  date: string;
  summary: string;
  links: Link[];
};

export const profile = {
  name: "Ooi Chong Hao",
  intro: "I’m a second-year IT student at Singapore Polytechnic. I build full-stack apps, AI tools and the occasional arcade game.",
  availability: "I’m looking for a 22-week AI or full-stack internship in Vietnam starting in March 2027.",
  photo: { src: "/profile.jpg", alt: "Ooi Chong Hao" },
  description:
    "Portfolio of Ooi Chong Hao, an Information Technology student at Singapore Polytechnic who builds full-stack apps, AI tools and browser games.",
};

// No phone number on the public page.
export const contact: Link[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chong-hao-ooi/", enabled: true },
  { label: "Devpost", href: "https://devpost.com/ooich12345", enabled: true },
  { label: "GitHub", href: "https://github.com/chonghaoooi", enabled: true },
  { label: "ooich12345@gmail.com", href: "mailto:ooich12345@gmail.com", enabled: true },
];

export const about = [
  "I’m Chong Hao. I study AI and Analytics at Singapore Polytechnic. Outside of class, I build things with friends, from a self-hosted chat app to a scavenger hunt you can play in your living room.",
  "I like working on the parts people rarely see. In EventNest, that meant making sure two people couldn’t claim the last seat at the same time. In MemWorker, it meant catching a promise in a conversation and turning it into a follow-up.",
  "I also teach Swift and SwiftUI through the Apple Developer Society and help people get started with local AI tools. I speak English and Mandarin.",
];

export const education = {
  school: "Singapore Polytechnic",
  award: "Diploma in Information Technology, specialising in AI and Analytics",
  dates: "Apr 2025 to Apr 2028 (expected)",
  gpa: "3.70 / 4.00",
  modules: [
    "AI & Machine Learning",
    "Full Stack Web Development",
    "Databases",
    "Secure Coding",
    "CI/CD",
  ],
};

export const projects: Project[] = [
  {
    title: "Sunset Shift",
    icon: "car",
    category: "Games",
    context: "Browser game",
    date: "Dec 2026",
    summary: "A pixel-art racer with three tracks, a garage and a time trial mode.",
    highlight: {
      cover: "sunset-shift",
      text: "Race from Coral Coast to Neon Harbor on three pixel-art tracks with an original soundtrack.",
    },
    points: [
      "I built the game in a single HTML file with a Canvas renderer and an original soundtrack. It supports keyboard and touch controls.",
      "Race through Coral Coast, Alpine Bay and Neon Harbor, then try to beat your best time.",
    ],
    stack: ["JavaScript", "Canvas", "Web Audio"],
    links: [
      { label: "Play game", href: "https://chonghaoooi.github.io/sunset-shift/", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/sunset-shift", enabled: true },
    ],
  },
  {
    title: "360° Room Hunt",
    icon: "pad",
    category: "Games",
    context: "JustBuildLah Hackathon",
    date: "Dec 2026",
    summary: "A multiplayer scavenger hunt that turns your room into a game.",
    highlight: {
      cover: "room-hunt",
      text: "Race your friends to find real objects from AI-generated clues. A more unusual find scores more points.",
    },
    points: [
      "Players join by QR code, scan the room with a phone camera and race to find objects that fit each clue.",
      "I added a sample room so you can try the game without sharing a photo or turning on your camera.",
    ],
    stack: ["React", "TypeScript", "Express", "Gemini", "Vitest"],
    links: [
      { label: "Try sample room", href: "https://roomhunters-production.up.railway.app/", enabled: true },
      { label: "Video demo", href: "https://www.youtube.com/shorts/PHAXNBpxS7M", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/ROOM_HUNTERS", enabled: true },
    ],
  },
  {
    title: "Detective Noir",
    icon: "noir",
    category: "Full stack",
    context: "Academic project, Back-End Development",
    date: "Jan to Feb 2026",
    summary:
      "Finish a wellness challenge, earn a clue and work out who did it. Your choices change how the case ends.",
    points: [
      "I built 25 REST endpoints and a ten-table MySQL database for the wellness tracker and detective game.",
      "I protected 18 endpoints with JWT authentication and used bcrypt for passwords and parameterised SQL for queries.",
    ],
    stack: ["Node.js", "Express", "MySQL"],
    links: [
      { label: "Live demo", href: "https://bed-ca2-sxz6.onrender.com", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/BED-CA2", enabled: true },
    ],
    image: {
      src: "/wellness.png",
      alt: "Home page of the wellness app, titled Detective Noir, with four steps that explain the game",
      width: 1280,
      height: 640,
    },
  },
  {
    title: "MemWorker",
    highlight: {
      cover: "memworker",
      text: "We reached the Dell InnovateDash finals with an app that turns case notes into follow-ups for youth workers.",
    },
    icon: "fox",
    category: "AI",
    context: "Dell InnovateDash 2026 finalist",
    date: "Jun 2026",
    summary:
      "A casework app that turns notes and recordings into summaries and follow-ups for youth workers.",
    points: [
      "I helped shape the daily casework interface and added automatic follow-ups from reminders in transcripts.",
      "I prepared the Railway API deployment bundle. The team used Redis-backed workers to keep longer AI tasks out of the request path.",
    ],
    stack: ["React Native", "Expo", "Node.js", "Supabase", "Redis", "RAG"],
    links: [
      { label: "Code", href: "https://github.com/NachikethReddyY/MemWorker", enabled: true },
      { label: "Finals recap", href: "https://www.linkedin.com/posts/chong-hao-ooi_dellinnovatedash-singaporepolytechnic-activity-7477126193058566144-77yX", enabled: true },
      { label: "Follow-up commit", href: "https://github.com/NachikethReddyY/MemWorker/commit/5047065e442b051af7b74fa41cdecae36649a2b8", enabled: true },
      { label: "Deployment PR", href: "https://github.com/NachikethReddyY/MemWorker/pull/17", enabled: true },
    ],
  },
  {
    title: "EventNest",
    icon: "tickets",
    category: "Full stack",
    context: "Team school project",
    date: "Nov 2026 to present",
    summary: "Find events, join a community and sync its calendar with Google or Apple Calendar.",
    points: [
      "I set up GitHub Actions to run lint and tests with an 80% coverage threshold, and configured the Vercel deployment.",
      "I built sign-up, login and sessions, attendee and organizer roles with protected routes, and RSVP capacity enforcement and cancellation.",
      "I built community subscriptions, admin permissions and a monthly calendar with an iCalendar feed.",
    ],
    stack: [
      "JavaScript",
      "Express 5",
      "PostgreSQL",
      "Jest",
      "Supertest",
      "Playwright",
      "GitHub Actions",
      "Vercel",
    ],
    links: [
      // The deployed home page is the team's "Proposed Screens" page, so it is not called a live demo.
      { label: "Proposed screens", href: "https://ay2627s2-class05-group01.vercel.app", enabled: true },
    ],
  },
  {
    title: "AI-Assisted Reporting & Email Automation",
    icon: "letter",
    category: "AI",
    context: "Three-person team project",
    date: "Jul 2026 to Aug 2026",
    summary:
      "A 14-step workflow that turns four labour market datasets into a report and a draft email.",
    points: [
      "I led the UiPath workflow that downloads data, checks the team’s Python analysis and generates a Word report. A person approves the Outlook email before it goes out.",
      "I integrated two GPT-5.1 steps that classify 34 ambiguous degree titles and draft the summary email.",
      "The workflow validates each classification for ID, category and confidence. It flags those below 0.80 for human review.",
    ],
    stack: ["UiPath", "Python", "pandas", "GPT-5.1"],
    links: [
      { label: "Code", href: "https://github.com/chonghaoooi/PDAS-CA2", enabled: true },
    ],
  },
  {
    title: "Restaurant Ordering System",
    icon: "food",
    category: "Full stack",
    context: "Individual school project",
    date: "Jun 2026 to Aug 2026",
    summary: "An ordering system with its checkout and review rules in the database.",
    points: [
      "I built transaction-safe checkout and purchase-verified review rules in PostgreSQL stored procedures.",
      "I evaluated indexes with query plans.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma"],
    links: [],
  },
  {
    title: "Machine Fault & Property Price Prediction",
    icon: "graph",
    category: "Data",
    context: "AI & ML coursework",
    date: "Nov 2026",
    summary: "I compared models for spotting rare machine faults and estimating property prices.",
    points: [
      "I compared four classifiers and tuned a Random Forest to predict rare machine faults, which are 5.8% of records. On the held-out test set, PR-AUC was 0.267 against a 0.058 baseline. The model caught 66% of faults at 24% precision.",
      "I compared five regression models for property prices. The final linear regression cut test MAE by 53% against the best baseline, with an R² of 0.74.",
    ],
    stack: ["Python", "pandas", "scikit-learn"],
    links: [],
  },
  {
    title: "LinkedIn Job Postings Salary Analysis",
    icon: "chart",
    category: "Data",
    context: "Academic project, Programming for Data Analytics",
    date: "Apr to Jun 2026",
    summary: "A comparison of pay by experience level and remote status.",
    points: [
      "I cleaned and merged course-provided data on 123,849 job postings. Converting mixed pay periods into annual salaries left 27,556 usable rows.",
      "Median salary rose from USD 48,880 for internships to USD 191,270 for executives.",
    ],
    stack: ["Python", "pandas", "Matplotlib"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/PDAS-CA1", enabled: true }],
  },
  {
    title: "AgniBot",
    highlight: {
      cover: "agnibot",
      text: "An AI chat app built with three friends. I worked on sign-in, memory search and a debugger for bot conversations.",
    },
    icon: "bot",
    category: "AI",
    context: "Personal project with three friends",
    date: "Oct 2026 to present",
    summary: "A self-hosted chat app where each AI assistant has its own role and memory.",
    points: [
      "I built ChatGPT sign-in with OAuth, token renewal and onboarding so people could use their subscriptions without an API key.",
      "I built a bot debugger that shows each turn's model calls, tool calls and failures.",
      "I fixed memory search so that it covers every saved fact.",
      "I redesigned the product page as a conversation to show how the app works.",
    ],
    stack: ["TypeScript", "Bun", "React", "SwiftUI"],
    links: [
      { label: "Code", href: "https://github.com/AgniAnt/AgniBot", enabled: true },
      { label: "Landing page commit", href: "https://github.com/AgniAnt/AgniBot/commit/23bc0e7d", enabled: true },
      { label: "Merged PRs", href: "https://github.com/AgniAnt/AgniBot/pulls?q=is%3Apr+is%3Amerged+author%3Achonghaoooi", enabled: true },
    ],
  },
  {
    title: "AgniReview",
    icon: "terminal",
    category: "AI",
    context: "AgniAnt team project, in progress",
    summary: "An in-house tool for AI-assisted code review.",
    points: [],
    stack: [],
    links: [{ label: "Code", href: "https://github.com/AgniAnt/aReview", enabled: true }],
  },
  {
    title: "SnapSell Security Review",
    icon: "lock",
    category: "Security",
    context: "Secure Coding coursework, pair project",
    date: "Jul to Aug 2026",
    summary: "A security assessment of a Node.js marketplace against the 2025 OWASP Top 10.",
    points: [
      "We documented 10 findings across five categories and proposed fixes, including parameterised queries for database access.",
    ],
    stack: ["Node.js", "MySQL", "Burp Suite", "Postman"],
    links: [],
  },
  {
    title: "RoadRunners",
    icon: "map",
    category: "AI",
    context: "TheFirst Spark 2026: Youth Symposium",
    date: "Jun 2026",
    summary: "An AI-guided learning app with branching career roadmaps and interactive coding lessons.",
    points: ["I made the generated roadmap steps persist after onboarding so the journey could be reopened."],
    stack: ["Next.js", "TypeScript", "Supabase", "Monaco", "ElevenLabs"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/roadrunners-zojclf", enabled: true },
      { label: "Roadmap PR", href: "https://github.com/NachikethReddyY/roadrunners/pull/1", enabled: true },
    ],
  },
  {
    title: "ReDDone",
    icon: "terminal",
    category: "AI",
    context: "Team project, GitHub contributor",
    summary: "An approval-based workflow that uses market evidence to generate and deploy a Next.js app.",
    points: ["I added selectable AI models for workflows and prepared the backend for Railway deployment."],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Railway"],
    links: [
      { label: "Model selection PR", href: "https://github.com/NachikethReddyY/reddone/pull/17", enabled: true },
      { label: "Railway PR", href: "https://github.com/NachikethReddyY/reddone/pull/3", enabled: true },
    ],
  },
  {
    title: "Lumina",
    icon: "bug",
    category: "AI",
    context: "Ralphthon @SG",
    date: "May 2026",
    summary: "A team prototype that turns raw bug reports into structured GitHub issues and routes them based on developer workload and availability.",
    points: [],
    stack: [],
    links: [
      { label: "Team recap", href: "https://www.linkedin.com/posts/cj-tee_today-i-and-friends-yeddula-nachiketh-reddy-activity-7461801348322234368-y_d7", enabled: true },
    ],
  },
  {
    title: "kaki",
    highlight: {
      cover: "kaki",
      text: "A campus app that turns a first hello into a study group, a lunch plan or a conversation with a mentor.",
    },
    icon: "people",
    category: "Full stack",
    context: "Edu2030 Vibe Hackathon and CSC Back-to-School Hackathon",
    date: "Sep 2026",
    summary: "A mobile-first community app for students in Singapore to find campus activities, study together and connect through clubs and peer mentorship.",
    points: ["The prototype includes activity discovery, join flows and privacy controls for peer support."],
    stack: ["React", "TypeScript", "Node.js", "SQLite"],
    links: [
      { label: "Live demo", href: "https://kaki-orcin.vercel.app/", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/kaki", enabled: true },
      { label: "Devpost", href: "https://devpost.com/software/kaki-1cyxla", enabled: true },
    ],
  },
  {
    title: "TrustLadder",
    icon: "bank",
    category: "AI",
    context: "OCBC Ignite Challenge 2026",
    date: "Oct 2026",
    summary: "A prototype for bank staff to review AI-generated draft responses, inspect the supporting evidence and record an approval decision.",
    points: [],
    stack: ["JavaScript", "HTML", "Vercel"],
    links: [
      { label: "Code", href: "https://github.com/chonghaoooi/OCBC-Trust-Ladder", enabled: true },
      { label: "Live demo", href: "https://ocbc-trust-ladder.vercel.app/", enabled: true },
    ],
  },
  {
    title: "+1lean Wellness Tracker",
    icon: "heart",
    category: "Full stack",
    context: "Personal project",
    summary: "A community fitness tracker with meal photos, workout posts, leaderboards and optional step sync from a phone.",
    points: [],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Capacitor"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/roblox-wellness-site", enabled: true }],
  },
  {
    title: "CCAbot",
    icon: "bot",
    category: "AI",
    context: "Personal project",
    summary: "A Discord bot for club event announcements and reminders. It can extract event details from pasted text, public forms and screenshots.",
    points: [],
    stack: ["Python", "discord.py", "Ollama", "Tesseract"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/ccabot", enabled: true }],
  },
  {
    title: "Local Form Autofill",
    icon: "pencil",
    category: "Full stack",
    context: "Browser extension",
    summary: "A browser extension that fills recurring Google and Microsoft Forms from a profile stored on the device.",
    points: [],
    stack: ["TypeScript", "Browser extensions"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/auto-fill-forms", enabled: true }],
  },
  {
    title: "Cashbux Market Sim",
    icon: "chart",
    category: "Full stack",
    context: ".exploreSWE team project",
    date: "Aug 2026",
    summary: "A stock-market simulator with real-time team and organiser dashboards for school investing events on a local network.",
    points: ["I added the Portfolio Therapist interface, the code that analyses trading behaviour and tests for the analysis."],
    stack: ["React", "TypeScript", "Socket.IO", "SQLite"],
    links: [
      { label: "Code", href: "https://github.com/chonghaoooi/smuhackathon", enabled: true },
      { label: "Devpost", href: "https://devpost.com/software/cashbux-market-simulator-with-ai", enabled: true },
    ],
  },
  {
    title: "Personal AI Gateway",
    icon: "terminal",
    category: "AI",
    context: "Personal infrastructure",
    date: "Nov 2026",
    summary: "One private gateway for using AI tools across my laptop and phone.",
    points: ["I built a Node.js gateway, a dashboard to track usage and a service monitor for my own devices."],
    stack: ["Node.js", "Tailscale"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/ai-proxy-tailscale", enabled: true }],
  },
  {
    title: "Picture in Picture",
    icon: "windows",
    category: "Tools",
    context: "Desktop utilities",
    summary: "Two Windows utilities that keep a picture or website visible while I work in another app.",
    points: [],
    stack: ["Windows"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/Picture-in-Picture-EVERYTHING", enabled: true }],
  },
  {
    title: "Refactored",
    icon: "leaf",
    category: "Data",
    context: "BuildingBloCS March Conference",
    date: "Mar 2025",
    summary: "Our team visualised bird population trends and possible threats to different species.",
    points: [],
    stack: ["Python", "Streamlit", "Matplotlib", "seaborn"],
    links: [{ label: "Devpost", href: "https://devpost.com/software/refactored", enabled: true }],
  },
];

const linkedInProfile = contact[0].href;

export const hackathons: Hackathon[] = [
  {
    title: "JustBuildLah Hackathon",
    date: "Dec 2026",
    summary: "Built 360° Room Hunt, a multiplayer scavenger hunt with camera clues and a live leaderboard.",
    links: [
      { label: "Demo video", href: "https://www.youtube.com/shorts/PHAXNBpxS7M", enabled: true },
      { label: "Project", href: "https://github.com/chonghaoooi/ROOM_HUNTERS", enabled: true },
    ],
  },
  {
    title: "OCBC Ignite Challenge",
    date: "Oct 2026",
    summary: "Built TrustLadder so bank staff could check the evidence behind an AI draft before approving it.",
    links: [{ label: "Project", href: "https://github.com/chonghaoooi/OCBC-Trust-Ladder", enabled: true }],
  },
  {
    title: "CSC Back-to-School Hackathon",
    date: "Sep 2026",
    summary: "Submitted kaki, a campus app for meeting peers through study sessions, clubs and mentoring.",
    links: [{ label: "Submission", href: "https://devpost.com/software/kaki-1cyxla", enabled: true }],
  },
  {
    title: "Edu2030 Vibe Hackathon",
    date: "Sep 2026",
    summary: "Our team prototyped kaki to help students form study groups and find people with shared interests.",
    links: [
      { label: "Team recap", href: "https://www.linkedin.com/posts/khantzay_edu2030-vibehackathon-hackathon-activity-7505463159449686017-B9sI", enabled: true },
      { label: "Event", href: "https://luma.com/wevny7a8", enabled: true },
      { label: "MAJU policy event", href: "https://luma.com/1g4iwyst", enabled: true },
    ],
  },
  {
    title: ".exploreSWE",
    date: "Aug 2026",
    summary: "Our team built Cashbux, a stock market simulator that gives beginners feedback on their trading habits.",
    links: [{ label: "Submission", href: "https://devpost.com/software/cashbux-market-simulator-with-ai", enabled: true }],
  },
  {
    title: "TheFirst Spark: Youth Symposium",
    date: "Jun 2026",
    summary: "Co-built RoadRunners, a learning app with branching roadmaps and interactive coding lessons.",
    links: [{ label: "Submission", href: "https://devpost.com/software/roadrunners-zojclf", enabled: true }],
  },
  {
    title: "Dell InnovateDash",
    date: "Jun 2026",
    summary: "Reached the finals with MemWorker, an app for youth workers built for the Singapore Children’s Society challenge.",
    links: [
      { label: "My recap", href: "https://www.linkedin.com/posts/chong-hao-ooi_dellinnovatedash-singaporepolytechnic-activity-7477126193058566144-77yX", enabled: true },
      { label: "Project", href: "https://github.com/NachikethReddyY/MemWorker", enabled: true },
    ],
  },
  {
    title: "Ralphthon @SG",
    date: "May 2026",
    summary: "Co-built Lumina, a prototype for triaging and assigning GitHub issues.",
    links: [
      { label: "Team recap", href: "https://www.linkedin.com/posts/cj-tee_today-i-and-friends-yeddula-nachiketh-reddy-activity-7461801348322234368-y_d7", enabled: true },
    ],
  },
  {
    title: "Autodesk Singapore AI Hackathon",
    date: "Mar to Apr 2026",
    summary: "Prototyped an AI-assisted solution with Autodesk engineers and Singapore Polytechnic students.",
    links: [{ label: "LinkedIn", href: linkedInProfile, enabled: true }],
  },
  {
    title: "PolyFinTech100 API Hackathon",
    date: "2025",
    summary: "Participated in the API hackathon for polytechnic students.",
    links: [
      { label: "LinkedIn", href: linkedInProfile, enabled: true },
      { label: "Event", href: "https://polyfintech100hackathon.sg/home-2025/", enabled: true },
    ],
  },
  {
    title: "BuildingBloCS March Conference",
    date: "Mar 2025",
    summary: "Our team built Refactored, a Python dashboard for exploring bird populations and threats to biodiversity.",
    links: [{ label: "Submission", href: "https://devpost.com/software/refactored", enabled: true }],
  },
  {
    title: "Singapore Informatics League",
    date: "2025",
    summary: "Competed in the programming contest with Singapore Polytechnic team J.A.C.",
    links: [{ label: "Scoreboard", href: "https://sginfoleague.org/archives/2025/scoreboard.pdf", enabled: true }],
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Swift"] },
  { group: "Frontend and mobile", items: ["React", "React Native", "Expo", "SwiftUI"] },
  {
    group: "Backend and data",
    items: ["Node.js", "Express", "Bun", "REST APIs", "PostgreSQL", "MySQL", "Prisma", "Supabase", "JWT", "bcrypt", "Session auth"],
  },
  {
    group: "AI and ML",
    items: ["LLM APIs (OpenAI/ChatGPT)", "RAG with vector embeddings", "scikit-learn", "pandas", "Matplotlib"],
  },
  {
    group: "Testing, DevOps and automation",
    items: ["Jest", "Supertest", "Playwright", "GitHub Actions", "Docker", "Vercel", "Railway", "Git/GitHub", "UiPath"],
  },
  {
    group: "Currently learning",
    items: ["AI agent frameworks", "CI/CD pipelines", "Agile and Scrum", "Web development", "Machine learning"],
  },
];

export const experience = [
  {
    role: "Sub-Committee Member",
    org: "Apple Developer Society, Singapore Polytechnic",
    date: "Jun 2026 to present",
    points: [
      "I mentored a five-person team through a five-day Swift bootcamp and taught Swift and SwiftUI. The team's iOS app was shown at Apple Developer Academy Singapore.",
      "I helped plan and deliver a local AI agents workshop on MLX and Core ML, and mentored about 20 participants during the hands-on activities.",
    ],
  },
  {
    role: "Freshmen Orientation Group Leader",
    org: "Singapore Polytechnic",
    date: "13 to 17 Apr 2026",
    points: [
      "I led about 20 first-year students through a five-day orientation and helped them settle into campus life.",
    ],
  },
  {
    role: "Student Volunteer",
    org: "Cyber Security Agency of Singapore",
    date: "14 Mar 2026",
    points: [
      "I helped more than 40 seniors recognise AI-generated images, deepfakes and scams through live demos and one-to-one guidance.",
    ],
  },
];

export const certifications = [
  {
    group: "Anthropic Academy",
    items: [
      "Building with the Claude API",
      "Introduction to Model Context Protocol",
      "Claude Code in Action",
      "Agent Skills",
      "Subagents",
    ],
  },
  {
    group: "DataCamp",
    items: ["Introduction & Intermediate Python", "Supervised Learning with scikit-learn"],
  },
  {
    group: "Awards and other",
    items: ["Dell InnovateDash 2026 Finalist", "UiPath automation certification", "AI4I Literacy in AI"],
  },
];
