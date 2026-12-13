// Portfolio content is backed by the résumé, public project records and contribution history.
import { dell, edu2030, justBuildLah, ralphthon, type Album } from "./photos";

export type Link = {
  label: string;
  href: string;
  /** Set to false to keep a link off the public page. */
  enabled: boolean;
};

export const projectCategories = ["Full stack", "AI", "Games", "Data", "Security", "Tools"] as const;
export const projectTypes = ["Hackathon", "Team project", "Coursework", "Personal"] as const;

// The order here matches the 20px tiles in public/sprites.png.
export const tiles = [
  "folder", "trophy", "face", "star", "sun", "car", "pad", "bot", "fox", "tickets", "letter",
  "noir", "food", "chart", "graph", "terminal", "lock", "map", "bug",
  "people", "bank", "heart", "pencil", "windows", "leaf",
] as const;

export type Project = {
  title: string;
  type: (typeof projectTypes)[number];
  icon: typeof tiles[number];
  highlight?: { cover: string; text: string; article?: string };
  category: (typeof projectCategories)[number];
  context: string;
  result?: string;
  date?: string;
  summary: string;
  points: string[];
  stack: string[];
  links: Link[];
  image?: { src: string; alt: string; width: number; height: number };
};

type Hackathon = {
  title: string;
  album?: Album;
  project?: string;
  track?: string;
  date: string;
  result?: string;
  summary: string;
  links: Link[];
};

export const profile = {
  name: "Ooi Chong Hao",
  intro: "Full-stack developer focused on applied AI.",
  availability: "Seeking a 22-week internship in Vietnam from March 2027 in AI or full-stack development.",
  photo: { src: "/profile-ralphthon.webp", alt: "Ooi Chong Hao at Ralphthon" },
  description:
    "Ooi Chong Hao’s engineering portfolio. Explore full-stack systems, applied AI and machine learning projects, with code, tests and competition results.",
};

// No phone number on the public page.
export const contact: Link[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chong-hao-ooi/", enabled: true },
  { label: "Devpost", href: "https://devpost.com/ooich12345", enabled: true },
  { label: "GitHub", href: "https://github.com/chonghaoooi", enabled: true },
  { label: "ooich12345@gmail.com", href: "mailto:ooich12345@gmail.com", enabled: true },
];

export const about = "I’m a second-year IT student at Singapore Polytechnic, specialising in AI and Analytics. I build apps with friends and teach SwiftUI through our Apple Developer Society.";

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

export const roomGallery = "https://justbuildlah-gallery.vercel.app/#p148";
const roomEvent = "JustBuildLah 2026";
const roomTrack = "Prompt Builders";
export const roomContext = `${roomEvent} · ${roomTrack}`;
export const roomPlacement = "1st out of 110 submissions";
export const roomRepository = "https://github.com/chonghaoooi/ROOM_HUNTERS";
export const roomDemo = "https://www.youtube.com/shorts/PHAXNBpxS7M";

export const projects: Project[] = [
  {
    title: "Room Hunters",
    type: "Hackathon",
    icon: "pad",
    category: "Games",
    context: roomContext,
    result: roomPlacement,
    date: "Dec 2026",
    summary: "Camera overlays and tests for duplicate scores",
    highlight: {
      cover: "room-hunters",
      article: "/projects/room-hunters/",
      text: "A multiplayer scavenger hunt where Gemini checks what players find on camera.",
    },
    points: [
      "I mapped object coordinates from the camera frame onto the cropped phone display. When objects overlap, a tap selects the smaller, more specific item first.",
      "The server counts each find once. My multiplayer test resubmits the same find and checks that the score stays the same.",
      "Players join by QR code. The sample room in 360° Room Hunt lets them try five rounds without sharing a photo.",
    ],
    stack: ["TypeScript", "Gemini", "Express", "React", "Vitest"],
    links: [
      { label: "Case study", href: "/projects/room-hunters/", enabled: true },
      { label: "Official result", href: roomGallery, enabled: true },
      { label: "Try sample room", href: "https://roomhunters-production.up.railway.app/", enabled: true },
      { label: "Tests", href: "https://github.com/chonghaoooi/ROOM_HUNTERS/blob/main/tests/multiplayer.test.ts", enabled: true },
      { label: "Video demo", href: roomDemo, enabled: true },
      { label: "Code", href: roomRepository, enabled: true },
    ],
  },
  {
    title: "MemWorker",
    type: "Hackathon",
    highlight: {
      cover: "memworker",
      text: "A voice assistant for youth workers. My parser turns spoken requests into reminders.",
    },
    icon: "fox",
    category: "AI",
    context: "Dell InnovateDash 2026",
    result: "Finalist",
    date: "Jun 2026",
    summary: "Turning spoken case notes into reminders",
    points: [
      "When a youth worker says “Remind me to call tomorrow,” the parser finds the action and due date. Explicit requests go straight to the inbox. Other follow-ups appear for review.",
      "I connected saved reminders to the React Native case notes screen so workers can see which actions they’ve already added.",
      "I prepared the Node.js API for Railway. Our team used Redis queues for slow AI jobs so the API could keep responding while workers processed recordings.",
    ],
    stack: ["React Native", "Node.js", "Redis", "TypeScript", "Expo", "Supabase", "PostgreSQL", "RAG"],
    links: [
      { label: "My code", href: "https://github.com/NachikethReddyY/MemWorker/commit/5047065e442b051af7b74fa41cdecae36649a2b8", enabled: true },
      { label: "Repository", href: "https://github.com/NachikethReddyY/MemWorker", enabled: true },
      { label: "Finals recap", href: dell.href, enabled: true },
      { label: "Deployment PR", href: "https://github.com/NachikethReddyY/MemWorker/pull/17", enabled: true },
    ],
  },
  {
    title: "AgniBot",
    type: "Team project",
    highlight: {
      cover: "agnibot",
      text: "Three friends and I are building AgniBot as a long-term project. I built the AI assistant’s SQL memory search and turn-by-turn debugger.",
    },
    icon: "bot",
    category: "AI",
    context: "Long-term team project with three friends",
    date: "Oct 2026 to present",
    summary: "SQL memory search and a turn-by-turn AI debugger",
    points: [
      "The search loaded the 200 most recent facts and filtered them in JavaScript. I moved matching into SQL so the limit applies after the search. Older facts can now appear in the results.",
      "I built a debugger that shows model calls, tool calls and the stop reason for each turn.",
      "I added OAuth sign-in with PKCE, token renewal and onboarding so users can connect a ChatGPT subscription without an API key.",
    ],
    stack: ["TypeScript", "Bun", "React", "SwiftUI"],
    links: [
      { label: "Memory fix", href: "https://github.com/AgniAnt/AgniBot/commit/6a4d9563", enabled: true },
      { label: "Debugger", href: "https://github.com/AgniAnt/AgniBot/commit/e4c6532f", enabled: true },
      { label: "OAuth", href: "https://github.com/AgniAnt/AgniBot/commit/9110f7e5", enabled: true },
      { label: "Code", href: "https://github.com/AgniAnt/AgniBot", enabled: true },
      { label: "Merged PRs", href: "https://github.com/AgniAnt/AgniBot/pulls?q=is%3Apr+is%3Amerged+author%3Achonghaoooi", enabled: true },
    ],
  },
  {
    title: "EventNest",
    type: "Coursework",
    icon: "tickets",
    category: "Full stack",
    context: "Team school project",
    date: "Nov 2026 to present",
    summary: "15 requests for one seat, one confirmed booking",
    points: [
      "I wrapped the capacity check and RSVP insert in one transaction. SELECT FOR UPDATE locks the event row, so the next request checks the updated attendee count.",
      "My test sends 15 simultaneous requests for one seat. It expects one booking (HTTP 201) and 14 conflicts (HTTP 409).",
      "I built sign-in, attendee and organiser permissions, community subscriptions and an iCalendar feed for Apple and Google Calendar.",
      "I set up GitHub Actions to run lint and tests with an 80% coverage threshold. The suite uses Jest, Supertest and Playwright.",
    ],
    stack: [
      "PostgreSQL",
      "Express 5",
      "Playwright",
      "JavaScript",
      "Jest",
      "Supertest",
      "GitHub Actions",
      "Vercel",
    ],
    links: [
      // The deployed home page is the team's "Proposed Screens" page, so it is not called a live demo.
      { label: "Proposed screens", href: "https://ay2627s2-class05-group01.vercel.app", enabled: true },
    ],
  },
  {
    title: "Fault detection & property pricing",
    type: "Coursework",
    icon: "graph",
    category: "Data",
    context: "AI & ML coursework",
    date: "Nov 2026",
    summary: "66% fault recall and a 53% drop in price prediction MAE",
    points: [
      "I tuned a Random Forest for rare faults. Test PR-AUC reached 0.267 against a 0.058 baseline, with 66% recall at 24% precision.",
      "Of five property price models, linear regression cut test MAE by 53% against the best baseline, with an R² of 0.74.",
    ],
    stack: ["Python", "pandas", "scikit-learn"],
    links: [],
  },
  {
    title: "AI reporting & email automation",
    type: "Coursework",
    icon: "letter",
    category: "AI",
    context: "Programming for Data Analytics, team of three",
    date: "Jul 2026 to Aug 2026",
    summary: "A 14-step workflow with human approval for AI reports",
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
    title: "Detective Noir",
    type: "Coursework",
    icon: "noir",
    category: "Full stack",
    context: "Academic project, Back-End Development",
    date: "Jan to Feb 2026",
    summary: "25 REST endpoints for a story-driven wellness game",
    points: [
      "I built the API and a ten-table MySQL database. Players complete wellness challenges to unlock clues in a detective story.",
      "I protected 18 routes with JWT authentication, hashed passwords with bcrypt and parameterised the SQL queries.",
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
    title: "kaki",
    type: "Hackathon",
    highlight: {
      cover: "kaki",
      text: "A campus app for finding mentors and planning activities. I built the demo and tested touch gestures.",
    },
    icon: "people",
    category: "Full stack",
    context: "Edu2030 Vibe Hackathon and CSC Back-to-School Hackathon",
    date: "Sep 2026",
    summary: "Mobile gesture tests for a campus app",
    points: [
      "The campus app helps students plan activities and find mentors. I built a browser demo with a fictional campus, seeded conversations and local state for saved activities.",
      "The Playwright tests distinguish a tap from a horizontal drag and check that vertical swipes over a carousel scroll the page.",
    ],
    stack: ["React", "TypeScript", "Playwright", "Node.js", "SQLite"],
    links: [
      { label: "Live demo", href: "https://kaki-orcin.vercel.app/", enabled: true },
      { label: "UI tests", href: "https://github.com/chonghaoooi/kaki/blob/main/tests/mobile-runtime.spec.ts", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/kaki", enabled: true },
      { label: "Devpost", href: "https://devpost.com/software/kaki-1cyxla", enabled: true },
    ],
  },
  {
    title: "RoadRunners",
    type: "Hackathon",
    icon: "map",
    category: "AI",
    context: "TheFirst Spark 2026: Youth Symposium",
    date: "Jun 2026",
    summary: "Saved AI career plans that learners can resume",
    points: [
      "Our app pairs branching career paths with interactive coding lessons. I saved the generated steps so learners could resume without regenerating their plan.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Monaco", "ElevenLabs"],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/roadrunners-zojclf", enabled: true },
      { label: "Roadmap PR", href: "https://github.com/NachikethReddyY/roadrunners/pull/1", enabled: true },
    ],
  },
  {
    title: "CCAbot",
    type: "Personal",
    icon: "bot",
    category: "AI",
    context: "Personal project",
    summary: "Event notices to Discord reminders with OCR and a local AI model",
    points: [
      "I used Playwright to render public forms and Tesseract to read screenshots. The bot passes the extracted text to Ollama to identify the event details.",
    ],
    stack: ["Python", "discord.py", "Ollama", "Tesseract"],
    links: [
      { label: "OCR commit", href: "https://github.com/chonghaoooi/ccabot/commit/cc3db533", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/ccabot", enabled: true },
    ],
  },
  {
    title: "Restaurant Ordering System",
    type: "Coursework",
    icon: "food",
    category: "Full stack",
    context: "Individual school project",
    date: "Jun 2026 to Aug 2026",
    summary: "Transactional checkout and purchase verification in PostgreSQL",
    points: [
      "I built transaction-safe checkout and purchase-verified review rules in PostgreSQL stored procedures.",
      "I evaluated indexes with query plans.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma"],
    links: [],
  },
  {
    title: "LinkedIn Job Postings Salary Analysis",
    type: "Coursework",
    icon: "chart",
    category: "Data",
    context: "Academic project, Programming for Data Analytics",
    date: "Apr to Jun 2026",
    summary: "Normalising salaries in a dataset of 123,849 job postings",
    points: [
      "I cleaned and merged course-provided data on 123,849 job postings. Converting mixed pay periods into annual salaries left 27,556 usable rows.",
      "Median salary rose from USD 48,880 for internships to USD 191,270 for executives.",
    ],
    stack: ["Python", "pandas", "Matplotlib"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/PDAS-CA1", enabled: true }],
  },
  {
    title: "AgniReview",
    type: "Team project",
    icon: "terminal",
    category: "AI",
    context: "AgniAnt team project, in progress",
    summary: "Tracing API changes across callers and contracts",
    points: [
      "The review pipeline compares model findings with a deterministic baseline that checks for broken contracts and calls to removed functions.",
    ],
    stack: ["GitHub Apps", "Docker"],
    links: [{ label: "Code", href: "https://github.com/AgniAnt/aReview", enabled: true }],
  },
  {
    title: "SnapSell Security Review",
    type: "Coursework",
    icon: "lock",
    category: "Security",
    context: "Secure Coding coursework, pair project",
    date: "Jul to Aug 2026",
    summary: "10 findings across five OWASP categories",
    points: [
      "We documented 10 findings across five categories and proposed fixes, including parameterised queries for database access.",
    ],
    stack: ["Node.js", "MySQL", "Burp Suite", "Postman"],
    links: [],
  },
  {
    title: "ReDDone",
    type: "Team project",
    icon: "terminal",
    category: "AI",
    context: "Team project, GitHub contributor",
    summary: "Model selection and Railway deployment for an app generator",
    points: [
      "I added model selection and prepared the API for Railway. Our workflow turns market research into a Next.js app that a person approves before deployment.",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Railway"],
    links: [
      { label: "Model selection PR", href: "https://github.com/NachikethReddyY/reddone/pull/17", enabled: true },
      { label: "Railway PR", href: "https://github.com/NachikethReddyY/reddone/pull/3", enabled: true },
    ],
  },
  {
    title: "Lumina",
    type: "Hackathon",
    icon: "bug",
    category: "AI",
    context: "Ralphthon @SG",
    date: "May 2026",
    summary: "Routing GitHub issues by developer workload",
    points: ["Our prototype turned free-text bug reports into GitHub issues and assigned them based on developer availability."],
    stack: [],
    links: [
      { label: "Team recap", href: ralphthon.href, enabled: true },
    ],
  },
  {
    title: "TrustLadder",
    type: "Hackathon",
    icon: "bank",
    category: "AI",
    context: "OCBC Ignite Challenge 2026",
    date: "Oct 2026",
    summary: "A review dashboard for simulated banking agents",
    points: [
      "Bank staff can inspect the evidence behind a scripted draft, make a decision and follow the activity stream across two tabs. The demo uses simulated data.",
    ],
    stack: ["JavaScript", "HTML", "Vercel"],
    links: [
      { label: "Dashboard commit", href: "https://github.com/chonghaoooi/OCBC-Trust-Ladder/commit/30397688", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/OCBC-Trust-Ladder", enabled: true },
      { label: "Live demo", href: "https://ocbc-trust-ladder.vercel.app/", enabled: true },
    ],
  },
  {
    title: "+1lean Wellness Tracker",
    type: "Personal",
    icon: "heart",
    category: "Full stack",
    context: "Personal project",
    summary: "Read-only MCP access to workouts, meals and steps",
    points: [
      "I added MCP tools for reading activity history and a user’s own posts, alongside the tracker’s existing web and mobile views.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Capacitor"],
    links: [
      { label: "MCP commit", href: "https://github.com/chonghaoooi/roblox-wellness-site/commit/980b73c9", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/roblox-wellness-site", enabled: true },
    ],
  },
  {
    title: "Local Form Autofill",
    type: "Personal",
    icon: "pencil",
    category: "Tools",
    context: "Browser extension",
    summary: "A browser extension that fills blank fields from a local profile",
    points: [
      "I stored the profile in chrome.storage.local and built the extension with Manifest V3. It fills dropdowns, grouped checkboxes and split date and time fields while preserving existing answers.",
    ],
    stack: ["TypeScript", "Browser extensions"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/auto-fill-forms", enabled: true }],
  },
  {
    title: "Cashbux Market Sim",
    type: "Hackathon",
    icon: "chart",
    category: "Full stack",
    context: ".exploreSWE team project",
    date: "Aug 2026",
    summary: "Detecting trading patterns in a real-time simulator",
    points: [
      "I built the Portfolio Therapist interface and rules for detecting trading patterns. One rule flags a purchase after a price rise of at least 15% when the price is in the top tenth of its recent range.",
    ],
    stack: ["React", "TypeScript", "Socket.IO", "SQLite"],
    links: [
      { label: "Analysis code", href: "https://github.com/chonghaoooi/smuhackathon/blob/main/portfolio-therapist-bubble/src/analytics.js", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/smuhackathon", enabled: true },
      { label: "Devpost", href: "https://devpost.com/software/cashbux-market-simulator-with-ai", enabled: true },
    ],
  },
  {
    title: "Personal AI Gateway",
    type: "Personal",
    icon: "terminal",
    category: "AI",
    context: "Personal infrastructure",
    date: "Nov 2026",
    summary: "Per-user access controls, usage tracking and service health",
    points: [
      "Tailscale connects my devices to the gateway. I added a dashboard to inspect usage and a monitor to track service health.",
    ],
    stack: ["Node.js", "Tailscale"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/ai-proxy-tailscale", enabled: true }],
  },
  {
    title: "Picture in Picture",
    type: "Personal",
    icon: "windows",
    category: "Tools",
    context: "Desktop utilities",
    summary: "Always-on-top windows for photos and websites",
    points: [],
    stack: ["Windows"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/Picture-in-Picture-EVERYTHING", enabled: true }],
  },
  {
    title: "Refactored",
    type: "Hackathon",
    icon: "leaf",
    category: "Data",
    context: "BuildingBloCS March Conference",
    date: "Mar 2025",
    summary: "A dashboard for bird populations and biodiversity threats",
    points: [],
    stack: ["Python", "Streamlit", "Matplotlib", "seaborn"],
    links: [{ label: "Devpost", href: "https://devpost.com/software/refactored", enabled: true }],
  },
];

const linkedInProfile = contact[0].href;

export const hackathons: Hackathon[] = [
  {
    title: roomEvent,
    album: justBuildLah,
    project: "Room Hunters",
    track: roomTrack,
    date: "5 Dec 2026",
    result: roomPlacement,
    summary: "Shaun Phing and I built a multiplayer scavenger hunt. I aligned the camera overlays and tested scoring retries.",
    links: [
      { label: "Case study", href: "/projects/room-hunters/", enabled: true },
      { label: "Official result", href: roomGallery, enabled: true },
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
    summary: "I submitted kaki, a campus app with a browser demo. Playwright tests check how taps and swipes interact with nested carousels.",
    links: [{ label: "Submission", href: "https://devpost.com/software/kaki-1cyxla", enabled: true }],
  },
  {
    title: "Edu2030 Vibe Hackathon",
    album: edu2030,
    date: "Sep 2026",
    summary: "Our team prototyped kaki to help students form study groups and find people with shared interests.",
    links: [
      { label: "Team recap", href: edu2030.href, enabled: true },
      { label: "Event", href: "https://luma.com/wevny7a8", enabled: true },
      { label: "MAJU policy event", href: "https://luma.com/1g4iwyst", enabled: true },
    ],
  },
  {
    title: ".exploreSWE",
    date: "Aug 2026",
    summary: "I built the trading analysis interface for Cashbux and wrote tests for the rules that flag risky trading patterns.",
    links: [{ label: "Submission", href: "https://devpost.com/software/cashbux-market-simulator-with-ai", enabled: true }],
  },
  {
    title: "TheFirst Spark: Youth Symposium",
    date: "Jun 2026",
    summary: "For RoadRunners, I made AI-generated roadmaps persist so students could reopen their learning plan after onboarding.",
    links: [{ label: "Submission", href: "https://devpost.com/software/roadrunners-zojclf", enabled: true }],
  },
  {
    title: "Dell InnovateDash 2026",
    album: dell,
    project: "MemWorker",
    date: "Jun 2026",
    result: "Finalist",
    summary: "I built a parser that turns spoken case notes into reminders for youth workers.",
    links: [
      { label: "My code", href: "https://github.com/NachikethReddyY/MemWorker/commit/5047065e442b051af7b74fa41cdecae36649a2b8", enabled: true },
      { label: "Finals recap", href: dell.href, enabled: true },
    ],
  },
  {
    title: "Ralphthon @SG",
    album: ralphthon,
    date: "May 2026",
    summary: "Our Lumina prototype turned free-text bug reports into GitHub issues and routed them according to developer workload.",
    links: [
      { label: "Team recap", href: ralphthon.href, enabled: true },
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
];

export const results = hackathons.filter(event => event.result);

export const skills = [
  {
    group: "Languages",
    icon: "code",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Swift"],
    project: "Room Hunters",
    example: "I mapped camera coordinates to the cropped phone screen so taps select the right object.",
    link: "Case study",
  },
  {
    group: "Frontend & mobile",
    icon: "phone",
    items: ["React", "Next.js", "React Native", "Expo", "SwiftUI"],
    project: "MemWorker",
    example: "I linked reminders to React Native case notes so youth workers can see which follow-ups they’ve already saved.",
    link: "My code",
  },
  {
    group: "Backend & APIs",
    icon: "server",
    items: ["Node.js", "Express", "Bun", "REST APIs", "OAuth", "JWT", "Session auth"],
    project: "Detective Noir",
    example: "I built 25 REST endpoints for a detective game and protected 18 routes with JWT authentication.",
    link: "Code",
  },
  {
    group: "Databases & caching",
    icon: "data",
    items: ["PostgreSQL", "MySQL", "SQLite", "Prisma", "Redis", "Supabase"],
    project: "EventNest",
    example: "I used a PostgreSQL row lock to prevent overbooking. In my test, 15 requests for the last seat produced one booking.",
  },
  {
    group: "Applied AI",
    icon: "model",
    items: ["LLM APIs", "RAG", "Vector embeddings", "MCP", "Tesseract OCR"],
    project: "AgniBot",
    example: "I built a debugger that traces model calls, tool calls and why the assistant stopped on each turn.",
    link: "Debugger",
  },
  {
    group: "Data science & ML",
    icon: "chart",
    items: ["pandas", "scikit-learn", "Matplotlib", "Regression", "Classification"],
    project: "Fault detection & property pricing",
    example: "I compared five price models. Linear regression cut mean absolute error by 53% against the best baseline.",
  },
  {
    group: "Testing & CI",
    icon: "check",
    items: ["Jest", "Vitest", "Supertest", "Playwright", "GitHub Actions"],
    project: "kaki",
    example: "My Playwright tests distinguish taps from drags and check that vertical swipes over a carousel still scroll the page.",
    link: "UI tests",
  },
  {
    group: "DevOps & automation",
    icon: "cloud",
    items: ["Docker", "Vercel", "Railway", "Git", "GitHub", "UiPath"],
    project: "AI reporting & email automation",
    example: "I built a UiPath workflow that checks the analysis, generates a Word report and waits for approval before sending it.",
    link: "Code",
  },
] as const;

export const learning = ["AI agent frameworks", "CI/CD pipelines", "Agile and Scrum"];

export const experience = [
  {
    role: "Sub-Committee Member",
    org: "Apple Developer Society, Singapore Polytechnic",
    date: "Jun 2026 to present",
    points: [
      "I taught Swift and SwiftUI to a team of five. They showcased their iOS app at Apple Developer Academy Singapore.",
      "I co-organised a local AI workshop on MLX and Core ML and mentored about 20 participants.",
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
    group: "Other certifications",
    items: ["UiPath automation certification", "AI4I Literacy in AI"],
  },
];
