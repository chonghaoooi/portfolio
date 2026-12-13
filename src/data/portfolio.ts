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
  date: string;
  result?: string;
  summary: string;
  links: Link[];
};

export const profile = {
  name: "Ooi Chong Hao",
  intro: "I build full-stack apps and AI tools with TypeScript, Python and PostgreSQL. I study AI and Analytics at Singapore Polytechnic.",
  availability: "I’m looking for a 22-week AI or full-stack internship in Vietnam starting in March 2027.",
  photo: { src: "/profile.jpg", alt: "Ooi Chong Hao" },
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

export const about = [
  "I’m Chong Hao, a second-year IT student at Singapore Polytechnic. I work across the database, API and interface. I’m especially interested in how software behaves when two requests arrive together or an AI task takes longer than expected.",
  "For EventNest, I wrote a test that sends 15 simultaneous requests for the last seat. For MemWorker, I built a way to turn a spoken request into a reminder while background workers handle the slower AI tasks.",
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

export const roomGallery = "https://justbuildlah-gallery.vercel.app/#p148";
export const roomRepository = "https://github.com/chonghaoooi/ROOM_HUNTERS";
export const roomDemo = "https://www.youtube.com/shorts/PHAXNBpxS7M";

export const projects: Project[] = [
  {
    title: "Room Hunters",
    icon: "pad",
    category: "Games",
    context: "JustBuildLah 2026",
    result: "Prompt Builders winner",
    date: "Dec 2026",
    summary: "I mapped AI detections onto phone camera views and tested how multiplayer scoring handles retries.",
    highlight: {
      cover: "room-hunters",
      article: "/projects/room-hunters/",
      text: "Shaun Phing and I built a multiplayer scavenger hunt using Gemini and a phone camera.",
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
    highlight: {
      cover: "memworker",
      text: "I built a parser that turns spoken requests in case notes into reminders with due dates.",
    },
    icon: "fox",
    category: "AI",
    context: "Dell InnovateDash 2026",
    result: "Finalist",
    date: "Jun 2026",
    summary: "I built the transcript parser that extracts follow-up tasks for youth workers.",
    points: [
      "When a youth worker says “Remind me to call tomorrow,” the parser finds the action and due date. Explicit requests go straight to the inbox. Other follow-ups appear for review.",
      "I connected saved reminders to the React Native case notes screen so workers can see which actions they’ve already added.",
      "I prepared the Node.js API for Railway. Our team used Redis queues for slow AI jobs so the API could keep responding while workers processed recordings.",
    ],
    stack: ["React Native", "Node.js", "Redis", "TypeScript", "Expo", "Supabase", "PostgreSQL", "RAG"],
    links: [
      { label: "My code", href: "https://github.com/NachikethReddyY/MemWorker/commit/5047065e442b051af7b74fa41cdecae36649a2b8", enabled: true },
      { label: "Repository", href: "https://github.com/NachikethReddyY/MemWorker", enabled: true },
      { label: "Finals recap", href: "https://www.linkedin.com/posts/chong-hao-ooi_dellinnovatedash-singaporepolytechnic-activity-7477126193058566144-77yX", enabled: true },
      { label: "Deployment PR", href: "https://github.com/NachikethReddyY/MemWorker/pull/17", enabled: true },
    ],
  },
  {
    title: "AgniBot",
    highlight: {
      cover: "agnibot",
      text: "I moved memory search into SQL so the assistant can find facts beyond the latest 200. I also built a turn-by-turn debugger.",
    },
    icon: "bot",
    category: "AI",
    context: "Personal project with three friends",
    date: "Oct 2026 to present",
    summary: "I fixed a memory search bug that made older facts invisible and built a debugger for AI conversations.",
    points: [
      "The search loaded the 200 most recent facts and filtered them in JavaScript. I moved matching into SQL so the limit applies after the search. Older facts can now appear in the results.",
      "I built a debugger that shows the model calls, tool calls and stop reason for each turn. Owners can trace where a conversation failed.",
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
    icon: "tickets",
    category: "Full stack",
    context: "Team school project",
    date: "Nov 2026 to present",
    summary: "I used PostgreSQL row locks to prevent double bookings when people compete for the last seat.",
    points: [
      "I wrapped the capacity check and RSVP insert in one transaction. SELECT FOR UPDATE locks the event row, so the next request checks the updated attendee count.",
      "I wrote a concurrency test that sends 15 requests for one seat. It checks for one successful booking (HTTP 201) and 14 conflicts (HTTP 409).",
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
    title: "Machine Fault & Property Price Prediction",
    icon: "graph",
    category: "Data",
    context: "AI & ML coursework",
    date: "Nov 2026",
    summary: "My fault classifier scored 0.267 PR-AUC against a 0.058 baseline. My price model cut test MAE by 53%.",
    points: [
      "I compared four classifiers and tuned a Random Forest to predict rare machine faults, which are 5.8% of records. On the held-out test set, PR-AUC was 0.267 against a 0.058 baseline. The model caught 66% of faults at 24% precision.",
      "I compared five regression models for property prices. The final linear regression cut test MAE by 53% against the best baseline, with an R² of 0.74.",
    ],
    stack: ["Python", "pandas", "scikit-learn"],
    links: [],
  },
  {
    title: "AI-Assisted Reporting & Email Automation",
    icon: "letter",
    category: "AI",
    context: "Three-person team project",
    date: "Jul 2026 to Aug 2026",
    summary: "I built a 14-step UiPath workflow that checks GPT classifications before preparing a report for approval.",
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
    icon: "noir",
    category: "Full stack",
    context: "Academic project, Back-End Development",
    date: "Jan to Feb 2026",
    summary: "I built 25 REST endpoints and a ten-table MySQL database for a wellness game.",
    points: [
      "Players complete wellness challenges to unlock clues in a detective story with multiple endings.",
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
    highlight: {
      cover: "kaki",
      text: "I built a campus app demo and tested how mobile gestures, scrolling and keyboard transitions interact.",
    },
    icon: "people",
    category: "Full stack",
    context: "Edu2030 Vibe Hackathon and CSC Back-to-School Hackathon",
    date: "Sep 2026",
    summary: "I built a mobile demo and tested how swipes, taps and keyboard transitions interact.",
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
    icon: "map",
    category: "AI",
    context: "TheFirst Spark 2026: Youth Symposium",
    date: "Jun 2026",
    summary: "I made AI-generated career roadmaps persist after onboarding.",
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
    icon: "bot",
    category: "AI",
    context: "Personal project",
    summary: "I combined Playwright, Tesseract OCR and a local language model to turn event notices into Discord reminders.",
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
    title: "Sunset Shift",
    icon: "car",
    category: "Games",
    context: "Browser game",
    date: "Dec 2026",
    summary: "I built a Canvas racer with a fixed physics step, synthesised audio and local time trials.",
    highlight: {
      cover: "sunset-shift",
      text: "I separated the 120 Hz driving simulation from the Canvas rendering loop and used Web Audio for the soundtrack.",
    },
    points: [
      "The simulation advances in 1/120-second steps. Rendering runs on requestAnimationFrame, so the physics step stays the same across different display refresh rates.",
      "I used Web Audio for the soundtrack and localStorage for saved progress. Keyboard and touch controls share the same three tracks.",
    ],
    stack: ["JavaScript", "Canvas", "Web Audio"],
    links: [
      { label: "Play game", href: "https://chonghaoooi.github.io/sunset-shift/", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/sunset-shift", enabled: true },
    ],
  },
  {
    title: "Restaurant Ordering System",
    icon: "food",
    category: "Full stack",
    context: "Individual school project",
    date: "Jun 2026 to Aug 2026",
    summary: "I put checkout and purchase verification in PostgreSQL stored procedures.",
    points: [
      "I built transaction-safe checkout and purchase-verified review rules in PostgreSQL stored procedures.",
      "I evaluated indexes with query plans.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma"],
    links: [],
  },
  {
    title: "LinkedIn Job Postings Salary Analysis",
    icon: "chart",
    category: "Data",
    context: "Academic project, Programming for Data Analytics",
    date: "Apr to Jun 2026",
    summary: "I normalised salaries across 123,849 job postings to compare pay by seniority and remote status.",
    points: [
      "I cleaned and merged course-provided data on 123,849 job postings. Converting mixed pay periods into annual salaries left 27,556 usable rows.",
      "Median salary rose from USD 48,880 for internships to USD 191,270 for executives.",
    ],
    stack: ["Python", "pandas", "Matplotlib"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/PDAS-CA1", enabled: true }],
  },
  {
    title: "AgniReview",
    icon: "terminal",
    category: "AI",
    context: "AgniAnt team project, in progress",
    summary: "A team project that traces the impact of a code change across callers and API contracts.",
    points: [
      "The review pipeline compares model findings with a deterministic baseline that checks for broken contracts and calls to removed functions.",
    ],
    stack: ["GitHub Apps", "Docker"],
    links: [{ label: "Code", href: "https://github.com/AgniAnt/aReview", enabled: true }],
  },
  {
    title: "SnapSell Security Review",
    icon: "lock",
    category: "Security",
    context: "Secure Coding coursework, pair project",
    date: "Jul to Aug 2026",
    summary: "Our review covered the OWASP Top 10 and documented ten findings across five categories.",
    points: [
      "We documented 10 findings across five categories and proposed fixes, including parameterised queries for database access.",
    ],
    stack: ["Node.js", "MySQL", "Burp Suite", "Postman"],
    links: [],
  },
  {
    title: "ReDDone",
    icon: "terminal",
    category: "AI",
    context: "Team project, GitHub contributor",
    summary: "I added model selection to the app generation workflow and prepared the API for Railway.",
    points: [
      "The team built a workflow that uses market research to generate and deploy a Next.js app with human approval.",
    ],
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
    summary: "Our prototype structured bug reports as GitHub issues and assigned them based on developer availability.",
    points: [],
    stack: [],
    links: [
      { label: "Team recap", href: "https://www.linkedin.com/posts/cj-tee_today-i-and-friends-yeddula-nachiketh-reddy-activity-7461801348322234368-y_d7", enabled: true },
    ],
  },
  {
    title: "TrustLadder",
    icon: "bank",
    category: "AI",
    context: "OCBC Ignite Challenge 2026",
    date: "Oct 2026",
    summary: "I built a browser-based review dashboard for simulated banking agents.",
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
    icon: "heart",
    category: "Full stack",
    context: "Personal project",
    summary: "I added a read-only MCP endpoint to a fitness tracker for meals, workouts and step counts.",
    points: [
      "I added tools for reading activity history and a user’s own posts, alongside the tracker’s existing web and mobile views.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Capacitor"],
    links: [
      { label: "MCP commit", href: "https://github.com/chonghaoooi/roblox-wellness-site/commit/980b73c9", enabled: true },
      { label: "Code", href: "https://github.com/chonghaoooi/roblox-wellness-site", enabled: true },
    ],
  },
  {
    title: "Local Form Autofill",
    icon: "pencil",
    category: "Tools",
    context: "Browser extension",
    summary: "I built a Manifest V3 extension that fills empty fields from a local profile.",
    points: [
      "I used chrome.storage.local for the profile and added support for dropdowns, grouped checkboxes and split date and time fields. The extension leaves existing answers intact.",
    ],
    stack: ["TypeScript", "Browser extensions"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/auto-fill-forms", enabled: true }],
  },
  {
    title: "Cashbux Market Sim",
    icon: "chart",
    category: "Full stack",
    context: ".exploreSWE team project",
    date: "Aug 2026",
    summary: "I wrote and tested trading behaviour analysis for a real-time investing simulator.",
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
    icon: "terminal",
    category: "AI",
    context: "Personal infrastructure",
    date: "Nov 2026",
    summary: "I built a Node.js gateway with per-user access controls, usage tracking and service monitoring.",
    points: [
      "Tailscale connects my devices to the gateway. I added a dashboard to inspect usage and a monitor to track service health.",
    ],
    stack: ["Node.js", "Tailscale"],
    links: [{ label: "Code", href: "https://github.com/chonghaoooi/ai-proxy-tailscale", enabled: true }],
  },
  {
    title: "Picture in Picture",
    icon: "windows",
    category: "Tools",
    context: "Desktop utilities",
    summary: "I built two always-on-top Windows utilities for keeping a photo or website visible while switching apps.",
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
    title: "JustBuildLah with Gemini 4 for Everyone",
    date: "5 Dec 2026",
    result: "Winner",
    summary: "Shaun Phing and I won the Prompt Builders track with ROOM HUNTERS. I mapped camera detections to the phone display and tested multiplayer scoring.",
    links: [
      { label: "Case study", href: "/projects/room-hunters/", enabled: true },
      { label: "Official result", href: roomGallery, enabled: true },
      { label: "Demo video", href: roomDemo, enabled: true },
      { label: "Project", href: roomRepository, enabled: true },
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
    title: "Dell InnovateDash",
    date: "Jun 2026",
    result: "Finalist",
    summary: "For MemWorker, I built the transcript parser that turns spoken requests into reminders. Our team used Redis workers to process recordings without blocking the API.",
    links: [
      { label: "My code", href: "https://github.com/NachikethReddyY/MemWorker/commit/5047065e442b051af7b74fa41cdecae36649a2b8", enabled: true },
      { label: "Finals recap", href: "https://www.linkedin.com/posts/chong-hao-ooi_dellinnovatedash-singaporepolytechnic-activity-7477126193058566144-77yX", enabled: true },
      { label: "Project", href: "https://github.com/NachikethReddyY/MemWorker", enabled: true },
    ],
  },
  {
    title: "Ralphthon @SG",
    date: "May 2026",
    summary: "Our Lumina prototype turned free-text bug reports into GitHub issues and routed them according to developer workload.",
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
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "Swift"] },
  { group: "Frontend and mobile", items: ["React", "React Native", "Expo", "SwiftUI"] },
  {
    group: "Backend and data",
    items: ["Node.js", "Express", "Bun", "REST APIs", "PostgreSQL", "MySQL", "Prisma", "Supabase", "Redis", "OAuth", "JWT", "Session auth"],
  },
  {
    group: "AI and ML",
    items: ["LLM APIs", "RAG with vector embeddings", "scikit-learn", "pandas", "Matplotlib", "Tesseract OCR"],
  },
  {
    group: "Testing, DevOps and automation",
    items: ["Jest", "Supertest", "Playwright", "GitHub Actions", "Docker", "Vercel", "Railway", "Git/GitHub", "UiPath"],
  },
  {
    group: "Currently learning",
    items: ["AI agent frameworks", "CI/CD pipelines", "Agile and Scrum"],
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
    items: ["JustBuildLah 2026 · Prompt Builders winner", "Dell InnovateDash 2026 · Finalist", "UiPath automation certification", "AI4I Literacy in AI"],
  },
];
