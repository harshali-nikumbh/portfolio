document.documentElement.classList.add("js");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const $ = (q, root = document) => root.querySelector(q);
const $$ = (q, root = document) => [...root.querySelectorAll(q)];
const projects = [
  {
    id: "harwi",
    name: "HarWi",
    subtitle: "Full-stack multi-agent AI companion",
    category: "AI / FULL-STACK",
    filters: ["ai", "fullstack"],
    accent: "#a9c7b4",
    bg: "radial-gradient(ellipse at center,#286d57,#102f2d 90%)",
    visual: "harwi",
    featured: true,
    desc: "A gentle AI companion that brings responsive conversations, real-time support interactions and multi-agent intelligence together.",
    tech: [
      "Next.js",
      "React",
      "FastAPI",
      "Python",
      "CrewAI",
      "WebSockets",
      "Redis",
      "Gemini",
    ],
    details: [
      "Designed a responsive full-stack conversational experience for supportive interactions.",
      "Structured the backend around multi-agent workflows with CrewAI, Gemini API and Hugging Face models.",
      "Implemented two-way real-time communication and context-aware responses, including sentiment analysis.",
    ],
    github: "https://github.com/harshali-nikumbh/harwi-ai-companion",
  },
  {
    id: "rift",
    name: "Rift Courier",
    subtitle: "Sci-fi browser arcade game",
    category: "CREATIVE CODING / GAME DEV",
    filters: ["creative"],
    accent: "#d3b6ad",
    bg: "radial-gradient(ellipse at center,#392666,#0c0d20)",
    visual: "rift",
    featured: true,
    desc: "A neon sci-fi arcade experience with procedural 3D-style visuals, color-switching mechanics and progressive missions.",
    tech: [
      "JavaScript",
      "Canvas API",
      "Web Audio API",
      "LocalStorage",
      "Vercel",
    ],
    details: [
      "Built procedural 3D-style rendering, real-time collision detection and color-switching mechanics.",
      "Created eight progressive missions, boss battles, endless mode, daily challenges and persistent cosmetic unlocks.",
      "Designed keyboard and touch controls, audio effects and adaptive difficulty.",
    ],
    github: "https://github.com/harshali-nikumbh/rift-courier",
    live: "https://rift-courier-dist.vercel.app",
  },
  {
    id: "place",
    name: "PlacePrep",
    subtitle: "Placement tracking platform",
    category: "FULL-STACK",
    filters: ["fullstack"],
    accent: "#b8b6dc",
    bg: "radial-gradient(ellipse at center,#6450a1,#24203e 95%)",
    visual: "place",
    desc: "A placement dashboard for organizing applications, interviews and progress with a database-backed workflow.",
    tech: ["Next.js 15", "TypeScript", "Supabase", "PostgreSQL", "Recharts"],
    details: [
      "Engineered authentication and CRUD workflows for managing applications and interviews.",
      "Used PostgreSQL via Supabase for persistence and Next.js with Tailwind CSS for the dashboard.",
      "Deployed with Vercel and GitHub CI/CD.",
    ],
    github: "https://github.com/harshali-nikumbh/PlacePrep",
    live: "https://place-prep-khaki.vercel.app/",
  },
  {
    id: "interview",
    name: "InterviewIQ",
    subtitle: "AI-powered interview preparation",
    category: "AI / FULL-STACK",
    filters: ["ai", "fullstack"],
    accent: "#b3afcf",
    bg: "radial-gradient(ellipse at center,#42346f,#151b34)",
    visual: "interview",
    desc: "Interactive mock interviews with AI-generated technical questions, response evaluation and performance feedback.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Gemini API"],
    details: [
      "Built role and difficulty selection for mock interview sessions.",
      "Developed interactive question flows with AI-driven response evaluation and feedback.",
      "Created a scorecard and responsive interface for reviewing performance.",
    ],
    github: "https://github.com/harshali-nikumbh/interviewIQ",
    live: "https://interview-iq-nine-xi.vercel.app/",
  },
  {
    id: "ewaste",
    name: "E-Waste Toxicity Prediction",
    subtitle: "Embedded environmental monitoring",
    category: "EMBEDDED / IoT",
    filters: ["embedded"],
    accent: "#a9c9b5",
    bg: "radial-gradient(ellipse at center,#325744,#102b21)",
    visual: "chip",
    desc: "A sensor-based real-time monitoring system using ESP32 and RTOS to explore environmental toxicity detection.",
    tech: ["ESP32", "FreeRTOS", "C/C++", "Sensors", "Environmental monitoring"],
    details: [
      "Integrated MQ135, DHT22 and HC-SR04 sensors with an ESP32-based system.",
      "Explored real-time task management, sensor readings, environmental data processing and LED/buzzer alerts.",
      "Research paper on e-waste toxicity prediction was selected at KIIT, Odisha.",
    ],
  },
  {
    id: "sales",
    name: "Sales Dashboard",
    subtitle: "Interactive frontend analytics",
    category: "FRONTEND / DATA VISUALIZATION",
    filters: ["fullstack"],
    accent: "#a6c1da",
    bg: "radial-gradient(ellipse at center,#315f82,#17283a)",
    visual: "sales",
    desc: "An interactive sales analytics dashboard with charts, filtering and year-based comparisons.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "Recharts", "Vercel"],
    details: [
      "Created a responsive landing page and data dashboard with a sales API route.",
      "Visualized sales across 2022–2024 with line, bar and pie charts and threshold filtering.",
      "Built and deployed the project as a frontend technical assessment.",
    ],
    live: "https://sales-dashboard-seven-fawn-22.vercel.app/",
  },
  {
    id: "learning",
    name: "Learning Dashboard",
    subtitle: "Learning progress interface",
    category: "FRONTEND",
    filters: ["fullstack"],
    accent: "#c3b3d6",
    bg: "radial-gradient(ellipse at center,#5c477b,#25223a)",
    visual: "learning",
    desc: "A responsive learning dashboard that organizes learning content and progress into a clear interface.",
    tech: ["React", "Web development", "Vercel"],
    details: [
      "Built a responsive dashboard as an independent frontend project.",
      "Focused on organized presentation and a clear learning-progress experience.",
    ],
    github: "https://github.com/harshali-nikumbh/learning-dashboard",
    live: "https://learning-dashboard-ruddy-eta.vercel.app/",
  },
  {
    id: "task",
    name: "Task Manager",
    subtitle: "MERN CRUD application",
    category: "FULL-STACK",
    filters: ["fullstack"],
    accent: "#adc3dc",
    bg: "radial-gradient(ellipse at center,#2c5277,#1e2437)",
    visual: "task",
    desc: "A full-stack task management application with authentication, protected API routes and task CRUD operations.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "bcrypt"],
    details: [
      "Implemented registration and login endpoints with JWT and password hashing.",
      "Built protected CRUD task endpoints with authentication middleware.",
      "Connected a frontend task-management experience to the backend API.",
    ],
  },
  {
    id: "vitalotus",
    name: "VitaLotus",
    subtitle: "Smart water-body conservation concept",
    category: "IoT / CLIMATE TECH CONCEPT",
    filters: ["embedded", "creative"],
    accent: "#b3c8ae",
    bg: "radial-gradient(ellipse at center,#326750,#162e2b)",
    visual: "lotus",
    desc: "A solar-powered smart-water concept combining sensor monitoring, filtration, aeration and caretaker alerts.",
    tech: ["ESP32", "IoT", "pH / TDS", "Solar", "AI concept"],
    details: [
      "Ideated solar-powered lotus petals for water conservation and quality monitoring.",
      "Proposed sensing pH, TDS, turbidity and temperature alongside aeration, skimming and filtration.",
      "Developed the concept for the Indradhanu International Grand Challenge in AI for Climate.",
    ],
  },
  {
    id: "dsp",
    name: "Speech Denoising",
    subtitle: "Digital signal processing mini-project",
    category: "SIGNAL PROCESSING",
    filters: ["embedded"],
    accent: "#d6a8bc",
    bg: "radial-gradient(ellipse at center,#5d315a,#281d37)",
    visual: "signal",
    desc: "Investigated speech denoising and compression using FFT and adaptive filters in MATLAB.",
    tech: ["MATLAB", "FFT", "Adaptive filters", "DSP"],
    details: [
      "Explored filtering and frequency-domain techniques for speech denoising.",
      "Studied signal compression and adaptive filtering as part of digital signal processing coursework.",
    ],
  },
  {
    id: "slam",
    name: "Visual SLAM",
    subtitle: "Computer vision localization and mapping",
    category: "COMPUTER VISION",
    filters: ["ai", "embedded"],
    accent: "#a6c5db",
    bg: "radial-gradient(ellipse at center,#2c506d,#162436)",
    visual: "slam",
    desc: "A Python and OpenCV experiment in multi-frame localization, mapping and SLAM.",
    tech: ["Python", "OpenCV", "RANSAC", "Computer vision"],
    details: [
      "Worked on feature matching and multi-frame localization.",
      "Used RANSAC inlier handling to explore visual mapping and localization.",
      "Generated trajectory output for a 15-position experiment.",
    ],
  },
  {
    id: "lane",
    name: "Lane Keeping System",
    subtitle: "Model-based design simulation",
    category: "CONTROL SYSTEMS",
    filters: ["embedded"],
    accent: "#c4b3d8",
    bg: "radial-gradient(ellipse at center,#4b3e72,#211c30)",
    visual: "lane",
    desc: "A MATLAB/Simulink lane-keeping model using PID control and a simulated lane trajectory.",
    tech: ["MATLAB", "Simulink", "PID control", "Model-based design"],
    details: [
      "Created a lane-keeping model with PID control for tracking a sine lane.",
      "Explored control-system performance and 3D simulation visualization.",
    ],
  },
  {
    id: "robot",
    name: "UR5 Pick & Place",
    subtitle: "Robotics and automation simulation",
    category: "ROBOTICS",
    filters: ["embedded"],
    accent: "#d6c1a0",
    bg: "radial-gradient(ellipse at center,#6c572d,#28251f)",
    visual: "robot",
    desc: "Simulated a robot-arm pick-and-place experiment in CoppeliaSim using inverse kinematics.",
    tech: ["CoppeliaSim", "UR5", "simIK", "RG2 gripper"],
    details: [
      "Implemented a pick-and-place task using a simulated UR5 arm and RG2 gripper.",
      "Used simIK to explore robotic positioning and movement in a virtual environment.",
    ],
  },
  {
    id: "bi",
    name: "Power BI Dashboards",
    subtitle: "Travel agency & wholesale analytics",
    category: "DATA ANALYTICS",
    filters: ["fullstack"],
    accent: "#d4b98c",
    bg: "radial-gradient(ellipse at center,#5b4c2f,#282520)",
    visual: "sales",
    desc: "Explored business intelligence through travel-agency booking and dry-fruit wholesale sales dashboards.",
    tech: ["Power BI", "Data visualization", "Business analytics", "KPIs"],
    details: [
      "Visualized travel bookings, cancellations, hotel, flight and insurance activity.",
      "Explored wholesale seasonal sales, profitability and repeat purchases through dashboard reporting.",
    ],
  },
  {
    id: "store",
    name: "E-commerce Frontend",
    subtitle: "Storefront interface practice",
    category: "FRONTEND",
    filters: ["fullstack"],
    accent: "#d9bea6",
    bg: "radial-gradient(ellipse at center,#614830,#282329)",
    visual: "store",
    desc: "A practice project exploring the layout and responsive interactions of a shopping storefront.",
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    details: [
      "Built a frontend storefront as a web-development practice project.",
      "Focused on layout, responsive design and core frontend concepts.",
    ],
    github: "https://github.com/harshali-nikumbh/amazon-clone",
    live: "https://harshali-nikumbh.github.io/amazon-clone/",
  },
  {
    id: "arcade",
    name: "Arcade Game Experiment",
    subtitle: "Browser game programming practice",
    category: "CREATIVE CODING",
    filters: ["creative"],
    accent: "#b8c3a5",
    bg: "radial-gradient(ellipse at center,#426744,#1a302b)",
    visual: "arcade",
    desc: "An early game development exercise exploring input, game loops, obstacle movement and collision handling.",
    tech: ["Game development", "JavaScript", "HTML/CSS"],
    details: [
      "Created a simple arcade programming exercise to practice game mechanics and player interaction.",
      "Explored basic movement, collision checks and scoring.",
    ],
    github: "https://github.com/harshali-nikumbh/flappy-bird-game",
  },
  {
    id: "java",
    name: "Java Programming Projects",
    subtitle: "Core Java development exercises",
    category: "SOFTWARE FUNDAMENTALS",
    filters: ["creative"],
    accent: "#d5ae95",
    bg: "radial-gradient(ellipse at center,#65432f,#2d2422)",
    visual: "terminal",
    desc: "Number guessing, student grade calculator, ATM interface and currency converter — Java fundamentals in practice.",
    tech: ["Java", "OOP", "Programming logic", "Debugging"],
    details: [
      "Completed a set of structured Java programming exercises during the CodSoft internship.",
      "Practiced control flow, object-oriented programming, structured logic and debugging.",
    ],
  },
];
const skills = [
  {
    name: "Programming languages",
    icon: "{ }",
    items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript"],
  },
  {
    name: "Frontend development",
    icon: "◫",
    items: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Angular (basic)",
      "Framer Motion",
      "Recharts",
      "Responsive UI",
    ],
  },
  {
    name: "Backend & real-time systems",
    icon: "⌘",
    items: [
      "FastAPI",
      "Node.js (basic)",
      "Express.js (basic)",
      "REST APIs",
      "WebSockets",
      "JWT",
      "bcrypt",
      "Session management",
      "Google OAuth",
      "CRUD",
    ],
  },
  {
    name: "Databases & storage",
    icon: "▤",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Redis",
      "SQL",
      "NoSQL",
      "LocalStorage",
    ],
  },
  {
    name: "AI, ML & computer vision",
    icon: "✦",
    items: [
      "CrewAI",
      "Gemini API",
      "Hugging Face",
      "Multi-agent systems",
      "Sentiment analysis",
      "OpenCV",
      "RANSAC",
      "Feature matching",
      "Visual SLAM",
    ],
  },
  {
    name: "Embedded systems & IoT",
    icon: "⚙",
    items: [
      "ESP32",
      "FreeRTOS",
      "RTOS",
      "RT-Thread (coursework)",
      "Arduino IDE",
      "8051",
      "LPC2148",
      "STM32 Nucleo-F446RE",
      "Sensor interfacing",
      "MQ135",
      "DHT22",
      "HC-SR04",
      "Wi-Fi / BLE",
    ],
  },
  {
    name: "Creative coding & games",
    icon: "◇",
    items: [
      "Canvas API",
      "Web Audio API",
      "Procedural 3D-style rendering",
      "Collision detection",
      "Game loops",
      "Keyboard / touch input",
      "LocalStorage",
    ],
  },
  {
    name: "Simulation & robotics",
    icon: "⊙",
    items: [
      "MATLAB",
      "Simulink",
      "CoppeliaSim",
      "PID control",
      "Model-based design",
      "UR5",
      "RG2 gripper",
      "simIK",
      "Inverse kinematics",
    ],
  },
  {
    name: "Data & signal processing",
    icon: "▥",
    items: [
      "Power BI",
      "Recharts",
      "FFT",
      "Adaptive filters",
      "Speech denoising",
      "Data visualization",
      "KPI dashboards",
      "Scilab",
      "OFDM",
      "Beamforming",
      "SFBC",
    ],
  },
  {
    name: "Developer tools & workflow",
    icon: "⌁",
    items: [
      "Git",
      "GitHub",
      "GitHub CI/CD",
      "Vercel",
      "VS Code",
      "Postman",
      "MySQL Workbench",
      "Maven",
      "OOP",
      "Data structures & algorithms",
      "Debugging",
      "API testing",
    ],
  },
];
const bars =
  '<div class="mini-chart">' +
  [37, 66, 47, 85, 60, 72, 96]
    .map((h) => '<i style="--h:' + h + '%"></i>')
    .join("") +
  "</div>";
const win = (inner) =>
  '<div class="mock-window"><div class="mock-top"><i></i><i></i><i></i></div>' +
  inner +
  "</div>";
function visual(p) {
  let content = "",
    cls = "";
  switch (p.visual) {
    case "harwi":
      content =
        '<div class="harwi-orb"></div>' +
        win(
          '<div class="harwi-ui"><div class="mock-sidebar"><i></i><i></i><i></i><i></i></div><div class="mock-chat"><strong>Hi, I’m HarWi. ✧</strong><div class="bubble">I’m here for you. How are you feeling today?</div><div class="bubble user">I want to talk.</div><div class="mock-input">Start a conversation…</div></div></div>',
        );
      break;
    case "rift":
      cls = "rift-visual";
      content =
        '<div class="rift-grid"></div><div class="rift-portals">' +
        [60, 112, 166, 224]
          .map(
            (s, i) => '<i style="--s:' + s + "px;--d:-" + i * 0.4 + 's"></i>',
          )
          .join("") +
        '</div><div class="rift-ship"></div><div class="rift-hud">RIFT COURIER<br><span class="rift-score">∞</span><br>ENDLESS MODE</div>';
      break;
    case "place":
      content = win(
        '<div class="place-ui"><strong>Placement overview</strong><div class="mini-stats"><div><small>Applications</small><b>—</b></div><div><small>Interviews</small><b>—</b></div><div><small>Offers</small><b>—</b></div></div>' +
          bars +
          "</div>",
      );
      break;
    case "interview":
      content = win(
        '<div class="interview-ui"><div class="ai-icon">✦</div><small>TECHNICAL ROUND</small><h4>Explain how an API works.</h4><div class="answer-line"></div><div class="answer-line"></div><div class="answer-line short"></div><div class="score-bar">AI FEEDBACK <span><i></i></span></div></div>',
      );
      break;
    case "chip":
      content =
        '<div class="chip-scene"><div class="sensor-wire"></div><div class="sensor-wire two"></div><div class="board"><div class="board-chip">ESP32</div></div><div class="sensor sensor-a">MQ135</div><div class="sensor sensor-b">HC-SR04</div><div class="sensor sensor-c">DHT22</div></div>';
      break;
    case "sales":
      content = win(
        '<div class="sales-ui"><strong>Sales analytics</strong><div class="mini-stats"><div><small>Revenue</small><b>—</b></div><div><small>Orders</small><b>—</b></div><div><small>Year</small><b>2024</b></div></div>' +
          bars +
          "</div>",
      );
      break;
    case "learning":
      content = win(
        '<div class="learning-ui"><strong>My learning</strong><div class="course"><i>JS</i><span>Frontend development</span><b>•</b></div><div class="course"><i>Py</i><span>Python essentials</span><b>•</b></div><div class="course"><i>DB</i><span>Database systems</span><b>•</b></div></div>',
      );
      break;
    case "task":
      content = win(
        '<div class="task-ui"><strong>My tasks</strong><div class="task-row done"><i></i><b>Plan project</b></div><div class="task-row"><i></i>Build API</div><div class="task-row"><i></i>Test & deploy</div></div>',
      );
      break;
    case "store":
      content = win(
        '<div class="store-ui"><strong>SHOPPING UI</strong><div class="store-grid"><i>◇</i><i>◈</i><i>○</i></div><div class="store-grid"><i>✦</i><i>▤</i><i>◎</i></div></div>',
      );
      break;
    case "arcade":
      cls = "graph-visual";
      content =
        '<svg viewBox="0 0 400 180" aria-hidden="true"><rect x="20" y="132" width="360" height="7" rx="3" fill="#d9b7ab75"/><g fill="#97b6a5"><rect x="90" y="110" width="20" height="22" rx="4"/><rect x="225" y="84" width="26" height="48" rx="4"/><rect x="320" y="106" width="18" height="26" rx="4"/></g><rect x="136" y="79" width="32" height="32" rx="7" transform="rotate(15 152 95)" fill="#d9b7ab"/><path d="M140 105Q175 55 210 88" stroke="#ead8ce88" stroke-dasharray="5 7" fill="none" stroke-width="2"/></svg>';
      break;
    case "signal":
      cls = "graph-visual";
      content =
        '<svg viewBox="0 0 400 160" aria-hidden="true"><path d="M0 80 H400 M0 40 H400 M0 120 H400" stroke="#ffffff30" stroke-width="1"/><path d="M0 80 L10 55 L20 97 L30 42 L40 80 L50 135 L60 51 L70 70 L80 22 L90 98 L100 80 L110 113 L120 51 L130 91 L140 62 L150 101 L160 76 L170 51 L180 98 L190 38 L200 80 L210 114 L220 61 L230 92 L240 42 L250 78 L260 112 L270 50 L280 85 L290 65 L300 95 L310 83 L320 67 L330 87 L340 72 L350 94 L360 65 L370 81 L380 69 L390 89 L400 80" fill="none" stroke="#ffd5e5" stroke-width="2" opacity=".5"/><path class="signal-path" d="M0 80 Q25 19 50 80 T100 80 T150 80 T200 80 T250 80 T300 80 T350 80 T400 80" fill="none" stroke="#d6a2bd" stroke-width="4" stroke-linecap="round"/></svg>';
      break;
    case "lotus":
      cls = "graph-visual";
      content =
        '<svg viewBox="0 0 350 180" aria-hidden="true"><ellipse cx="175" cy="132" rx="128" ry="33" stroke="#9ed8d6" fill="#63d7c72b" stroke-width="2"/><ellipse cx="175" cy="132" rx="100" ry="23" stroke="#b8d0c0" stroke-dasharray="6 6" fill="none"/><g fill="#a9bfa7" stroke="#c2d2b4" stroke-width="2"><path d="M175 125 Q85 108 58 57 Q145 51 175 125"/><path d="M175 125 Q95 67 119 22 Q177 54 175 125"/><path d="M175 125 Q257 108 292 57 Q205 51 175 125"/><path d="M175 125 Q255 67 231 22 Q173 54 175 125"/><path d="M175 125 Q135 64 175 8 Q215 64 175 125" fill="#c6cba2"/></g><circle cx="175" cy="124" r="14" fill="#f0eca9"/><path d="M175 145v25" stroke="#a3c7c0" stroke-dasharray="4 5" stroke-width="2"/></svg>';
      break;
    case "slam":
      cls = "graph-visual";
      content =
        '<svg viewBox="0 0 400 180" aria-hidden="true"><g stroke="#9dc5ff30" stroke-width="1"><path d="M20 20h360M20 60h360M20 100h360M20 140h360M40 0v180M100 0v180M160 0v180M220 0v180M280 0v180M340 0v180"/></g><g fill="#92c4fa" opacity=".45">' +
        Array.from(
          { length: 30 },
          (_, i) =>
            '<circle cx="' +
            (22 + ((i * 67) % 350)) +
            '" cy="' +
            (8 + ((i * 29) % 160)) +
            '" r="2"/>',
        ).join("") +
        '</g><path class="signal-path" d="M30 151 L80 131 L112 142 L140 90 L200 105 L230 58 L280 77 L350 22" stroke="#abc9ba" fill="none" stroke-width="3"/><circle cx="350" cy="22" r="7" fill="#d9b7ab"/></svg>';
      break;
    case "lane":
      cls = "graph-visual";
      content =
        '<svg viewBox="0 0 400 180" aria-hidden="true"><path d="M20 163 Q110 70 210 94 T380 25" stroke="#a8a8c4" stroke-width="43" fill="none"/><path d="M20 163 Q110 70 210 94 T380 25" stroke="#37364c" stroke-width="39" fill="none"/><path d="M20 163 Q110 70 210 94 T380 25" stroke="#fff" stroke-dasharray="8 9" fill="none" stroke-width="2"/><path d="M20 163 Q110 70 210 94 T380 25" stroke="#d4a8ff" stroke-width="2" fill="none"/><rect x="188" y="84" width="36" height="19" rx="5" fill="#d9b7ab" transform="rotate(4 206 94)"/></svg>';
      break;
    case "robot":
      cls = "graph-visual";
      content =
        '<svg viewBox="0 0 400 180" aria-hidden="true"><path d="M70 158h260" stroke="#fff5" stroke-width="3"/><rect x="120" y="135" width="67" height="22" rx="5" fill="#b2aa92"/><path d="M154 142 L164 90 L222 37 L274 62 L290 105" stroke="#edcd85" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g fill="#2d2b32" stroke="#d8c184" stroke-width="3"><circle cx="164" cy="90" r="12"/><circle cx="222" cy="37" r="12"/><circle cx="274" cy="62" r="11"/></g><path d="M278 104v16h8m17-16v16h-8" stroke="#e3e4d5" stroke-width="5" fill="none"/><rect x="279" y="124" width="25" height="25" rx="3" fill="#9fbfae"/></svg>';
      break;
    default:
      content = win(
        '<div class="mini-terminal"><em>public class</em> Main {<br> &nbsp; <span>static void</span> main() {<br> &nbsp; &nbsp; System.out.println(<span>"Hello!"</span>);<br> &nbsp; }<br>}</div>',
      );
  }
  return (
    '<div class="project-visual ' +
    cls +
    '" style="--card-accent:' +
    p.accent +
    ";--visual-bg:" +
    p.bg +
    '"><div class="project-top-label">' +
    p.name.toUpperCase() +
    "</div>" +
    (p.featured ? '<span class="project-feature">FEATURED</span>' : "") +
    content +
    '<span class="visual-label">CONCEPT VISUAL</span></div>'
  );
}
function links(p, detail = true) {
  return (
    '<div class="project-links">' +
    (p.live
      ? '<a href="' + p.live + '" target="_blank" rel="noopener">Live demo</a>'
      : "") +
    (p.github
      ? '<a href="' + p.github + '" target="_blank" rel="noopener">GitHub</a>'
      : "") +
    (detail
      ? '<button type="button" class="details" data-project="' +
        p.id +
        '">Project details +</button>'
      : "") +
    "</div>"
  );
}
const grid = $("#projectGrid");
grid.innerHTML = projects
  .map(
    (p, i) =>
      '<article class="project-card depth-card reveal"' +
      (p.featured ? ' data-motion="project-art"' : ' data-motion="project"') +
      ' data-id="' +
      p.id +
      '" data-filters="' +
      p.filters.join(" ") +
      '" style="--card-accent:' +
      p.accent +
      '">' +
      visual(p) +
      '<div class="project-body"><div class="project-title-row"><div><h3>' +
      p.name +
      '</h3><p class="project-category">' +
      p.category +
      '</p></div></div><p class="project-desc">' +
      p.desc +
      '</p><div class="tags">' +
      p.tech
        .slice(0, 5)
        .map((t) => '<span class="tag">' + t + "</span>")
        .join("") +
      (p.tech.length > 5
        ? '<span class="tag">+' + (p.tech.length - 5) + "</span>"
        : "") +
      "</div>" +
      links(p) +
      "</div></article>",
  )
  .join("");
$("#skillsGrid").innerHTML = skills
  .map(
    (s, i) =>
      '<article class="skill-card depth-card reveal" data-motion="skill"><div class="skill-title"><div class="skill-icon">' +
      s.icon +
      "</div><h4>" +
      s.name +
      '</h4></div><div class="tags">' +
      s.items.map((t) => '<span class="tag">' + t + "</span>").join("") +
      "</div></article>",
  )
  .join("");
let selected = "all",
  expanded = false;
const more = document.createElement("button");
more.className = "btn outlined more-button";
more.type = "button";
more.textContent = "Explore all " + projects.length + " projects";
grid.after(more);
function updateProjects() {
  let visible = 0;
  $$(".project-card").forEach((card) => {
    const matches =
      selected === "all" || card.dataset.filters.split(" ").includes(selected);
    const shouldShow =
      matches && (selected !== "all" || expanded || visible < 6);
    card.hidden = !shouldShow;
    if (shouldShow) {
      visible++;
      if (!reduced && !card.classList.contains("visible"))
        observe.observe(card);
      else if (reduced) card.classList.add("visible");
    }
  });
  requestAnimationFrame(scrollUpdate);
  more.hidden = selected !== "all";
  more.textContent = expanded
    ? "Show featured projects"
    : "Explore all " + projects.length + " projects";
  more.setAttribute("aria-expanded", String(expanded));
}
$$(".filter").forEach((b) =>
  b.addEventListener("click", () => {
    $$(".filter").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    selected = b.dataset.filter;
    expanded = false;
    updateProjects();
  }),
);
more.addEventListener("click", () => {
  expanded = !expanded;
  updateProjects();
  if (!expanded)
    $("#work").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
});
const dialog = $("#projectDialog");
let lastFocus;
grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-project]");
  if (!btn) return;
  const p = projects.find((x) => x.id === btn.dataset.project);
  if (!p) return;
  lastFocus = btn;
  $("#dialogContent").innerHTML =
    '<p class="eyebrow"><span></span>' +
    p.category +
    "</p><h2>" +
    p.name +
    "</h2><p>" +
    p.subtitle +
    "</p>" +
    visual(p) +
    "<h3>What I built / explored</h3><ul>" +
    p.details.map((d) => "<li>" + d + "</li>").join("") +
    '</ul><h3>Technology</h3><div class="tags">' +
    p.tech.map((t) => '<span class="tag">' + t + "</span>").join("") +
    "</div>" +
    links(p, false);
  dialog.showModal();
  document.body.style.overflow = "hidden";
  $(".dialog-close").focus();
});
$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  lastFocus?.focus();
});
// One continuous, staggered scroll entrance for visible headings, cards and individual metrics.
const revealEls = $$(".reveal");
function runCounter(node) {
  if (node.dataset.animated) return;
  node.dataset.animated = "1";
  const value = Number(node.dataset.count),
    decimals = Number(node.dataset.decimals || 0);
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / 1050);
    node.textContent = (value * (1 - Math.pow(1 - t, 3))).toFixed(decimals);
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const observe = new IntersectionObserver(
  (entries) => {
    const incoming = entries
      .filter(
        (e) =>
          e.isIntersecting &&
          !e.target.hidden &&
          !e.target.classList.contains("visible"),
      )
      .sort((a, b) =>
        Math.abs(a.boundingClientRect.top - b.boundingClientRect.top) < 24
          ? a.boundingClientRect.left - b.boundingClientRect.left
          : a.boundingClientRect.top - b.boundingClientRect.top,
      );
    incoming.forEach((entry, i) => {
      const el = entry.target;
      const delay = Math.min(i * 85, 340);
      el.style.setProperty("--stagger", delay + "ms");
      el.classList.add("visible");
      observe.unobserve(el);
      if (el.classList.contains("metric"))
        $$("[data-count]", el).forEach((n) =>
          setTimeout(() => runCounter(n), delay + 150),
        );
    });
  },
  { threshold: 0.075, rootMargin: "0px 0px 85px 0px" },
);
revealEls.forEach((e) => {
  if (reduced) {
    e.classList.add("visible");
    return;
  }
  // Each child has its own softness and order, not a single reveal of an entire group.
  const children = e.matches(".bio-panel")
    ? $$("h3,p,.bio-pills", e)
    : e.matches(".section-head")
      ? $$(".eyebrow,h2,:scope > p", e)
      : e.matches(".writer-panel")
        ? $$("h3,p", e)
        : [];
  children.forEach((child, i) => {
    child.classList.add("flow-child");
    child.style.setProperty("--child-stagger", 100 + i * 90 + "ms");
  });
  observe.observe(e);
});
updateProjects();
// Keep decorative animation on-screen; pause the parts the visitor cannot see.
if (!reduced) {
  const ambientObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle("ambient-paused", !e.isIntersecting),
      ),
    { rootMargin: "100px 0px", threshold: 0 },
  );
  $$(
    ".hero-art,.hero-copy,.marquee,.project-visual,.metric,.writer-panel,.about-ambient,.contact-panel",
  ).forEach((el) => ambientObserver.observe(el));
}
const nav = $("#nav"),
  toggle = $(".menu-toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
});
$$("#nav a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }),
);
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting)
        $$("#nav a").forEach((a) =>
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + e.target.id,
          ),
        );
    });
  },
  { rootMargin: "-25% 0px -55% 0px" },
);
$$("main section").forEach((s) => navObserver.observe(s));
let isScrolling = false;
function scrollUpdate() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.width = (max ? (scrollY / max) * 100 : 0) + "%";
  isScrolling = false;
}
addEventListener(
  "scroll",
  () => {
    if (!isScrolling) {
      isScrolling = true;
      requestAnimationFrame(scrollUpdate);
    }
  },
  { passive: true },
);
scrollUpdate();
if (!reduced && finePointer) {
  // Low-amplitude perspective, tuned independently per type of card.
  // The individual icon, artwork, reflection and timeline effects remain distinct.
  $$("[data-motion]").forEach((card) => {
    const mode = card.dataset.motion;
    const tuning = {
      portrait: [3.1, 4, 0.28, 2.5],
      light: [2.8, 2, 0.5, 2],
      metric: [3.5, 3, 0.32, 3],
      illustration: [3, 5, 0.34, 2],
      "project-art": [3.6, 8, 0.32, 3],
      project: [2.5, 3, 0.25, 2],
      skill: [2.1, 1, 0.2, 1.5],
      timeline: [1.5, 1, 0.22, 1],
      credential: [2.4, 1, 0.24, 2],
      contact: [1.3, 0, 0, 1],
    };
    const [amp, travel, light, lift] = tuning[mode] || [2, 1, 0.22, 1.5];
    const current = {
      rx: 0,
      ry: 0,
      lift: 0,
      gx: 50,
      gy: 50,
      px: 0,
      py: 0,
      shine: 0,
    };
    const target = { ...current };
    let raf = 0,
      last = 0,
      rect = null;
    const keys = Object.keys(current);
    const applied = {};
    function setVar(name, value) {
      if (applied[name] !== value) {
        applied[name] = value;
        card.style.setProperty(name, value);
      }
    }
    function render() {
      setVar("--rx", current.rx.toFixed(3) + "deg");
      setVar("--ry", current.ry.toFixed(3) + "deg");
      setVar("--lift", current.lift.toFixed(2) + "px");
      setVar("--mouse-x", current.gx.toFixed(2) + "%");
      setVar("--mouse-y", current.gy.toFixed(2) + "%");
      setVar("--layer-x", current.px.toFixed(2) + "px");
      setVar("--layer-y", current.py.toFixed(2) + "px");
      setVar("--shine", current.shine.toFixed(3));
    }
    function animate(t) {
      const dt = last ? Math.min(42, t - last) : 16;
      last = t;
      const a = 1 - Math.exp(-dt / 180);
      let maxDiff = 0;
      keys.forEach((key) => {
        current[key] += (target[key] - current[key]) * a;
        maxDiff = Math.max(maxDiff, Math.abs(target[key] - current[key]));
      });
      render();
      if (maxDiff > 0.028) {
        raf = requestAnimationFrame(animate);
      } else {
        keys.forEach((k) => (current[k] = target[k]));
        render();
        raf = 0;
        last = 0;
      }
    }
    function run() {
      if (!raf) raf = requestAnimationFrame(animate);
    }
    function aim(e) {
      rect = rect || card.getBoundingClientRect();
      const x = Math.max(
          -0.5,
          Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5),
        ),
        y = Math.max(
          -0.5,
          Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5),
        );
      target.rx = -y * amp * 2;
      target.ry = x * amp * 2;
      target.lift = -lift;
      if (mode !== "contact") {
        target.gx = (x + 0.5) * 100;
        target.gy = (y + 0.5) * 100;
      }
      target.px = x * travel;
      target.py = y * travel;
      target.shine = light;
      run();
    }
    card.addEventListener(
      "pointerenter",
      (e) => {
        rect = card.getBoundingClientRect();
        card.classList.add("is-engaged");
        aim(e);
      },
      { passive: true },
    );
    card.addEventListener("pointermove", aim, { passive: true });
    card.addEventListener("pointerleave", () => {
      rect = null;
      card.classList.remove("is-engaged");
      Object.assign(target, {
        rx: 0,
        ry: 0,
        lift: 0,
        gx: 50,
        gy: 50,
        px: 0,
        py: 0,
        shine: 0,
      });
      run();
    });
  });
  $$(".magnetic").forEach((el) => {
    el.addEventListener(
      "pointermove",
      (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform =
          "translate(" +
          (e.clientX - r.left - r.width / 2) * 0.055 +
          "px," +
          (e.clientY - r.top - r.height / 2) * 0.065 +
          "px)";
      },
      { passive: true },
    );
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
  const art = $("#heroArt");
  art.addEventListener(
    "pointermove",
    (e) => {
      const r = art.getBoundingClientRect();
      art.style.setProperty(
        "--px",
        (e.clientX - r.left - r.width / 2) * 0.035 + "px",
      );
      art.style.setProperty(
        "--py",
        (e.clientY - r.top - r.height / 2) * 0.035 + "px",
      );
    },
    { passive: true },
  );
  art.addEventListener("pointerleave", () => {
    art.style.setProperty("--px", "0px");
    art.style.setProperty("--py", "0px");
  });
  const aura = $("#cursorAura");
  let x = innerWidth / 2,
    y = innerHeight / 2,
    tx = x,
    ty = y,
    af = 0,
    at = 0;
  function auraFrame(t) {
    const dt = at ? Math.min(42, t - at) : 16;
    at = t;
    const f = 1 - Math.exp(-dt / 170);
    x += (tx - x) * f;
    y += (ty - y) * f;
    aura.style.transform =
      "translate3d(" + (x - 230) + "px," + (y - 230) + "px,0)";
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.4)
      af = requestAnimationFrame(auraFrame);
    else {
      af = 0;
      at = 0;
    }
  }
  addEventListener(
    "pointermove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      aura.classList.add("active");
      if (!af) af = requestAnimationFrame(auraFrame);
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () =>
    aura.classList.remove("active"),
  );
}
const roles = [
  "Full-stack developer.",
  "AI & intelligent systems explorer.",
  "Creative software builder.",
  "Embedded systems enthusiast.",
  "Writer & author.",
];
let roleIndex = 0;
const role = $("#role");
if (!reduced) {
  setInterval(() => {
    role.classList.add("role-exit");
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      role.textContent = roles[roleIndex];
      role.classList.remove("role-exit");
    }, 320);
  }, 3600);
}
$("#copy-email").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("harshalinikumbh30@gmail.com");
    $("#copy-status").textContent = "Email copied!";
    $("#copy-email").textContent = "Copied";
    setTimeout(() => {
      $("#copy-email").textContent = "Copy";
      $("#copy-status").textContent = "";
    }, 2500);
  } catch {
    $("#copy-status").textContent = "Select the email address to copy it.";
  }
});
$("#copyright").textContent = new Date().getFullYear();
if (!reduced) {
  const canvas = $("#stars"),
    ctx = canvas.getContext("2d");
  if (ctx) {
    let w,
      h,
      particles = [],
      mx = 0.5,
      my = 0.5,
      smx = 0.5,
      smy = 0.5,
      last = performance.now(),
      request = 0;
    function resize() {
      w = innerWidth;
      h = innerHeight;
      const dpr = 1;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from(
        { length: Math.min(70, Math.round(w / 22)) },
        () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.4 + Math.random() * 0.95,
          a: 0.08 + Math.random() * 0.18,
          v: 0.1 + Math.random() * 0.24,
        }),
      );
    }
    addEventListener("resize", resize, { passive: true });
    resize();
    addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX / w;
        my = e.clientY / h;
      },
      { passive: true },
    );
    function frame(t) {
      if (t - last < 40) {
        request = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(80, t - last);
      last = t;
      const f = 1 - Math.exp(-dt / 160);
      smx += (mx - smx) * f;
      smy += (my - smy) * f;
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p, i) => {
        p.y -= (p.v * dt) / 16;
        if (p.y < 0) p.y = h;
        const x = p.x + (smx - 0.5) * (i % 6) * 5,
          y = p.y + (smy - 0.5) * (i % 5) * 5;
        ctx.fillStyle =
          i % 4 === 0
            ? "rgba(217,183,171," + p.a + ")"
            : "rgba(190,187,220," + p.a + ")";
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      request = requestAnimationFrame(frame);
    }
    request = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(request);
      else {
        last = performance.now();
        request = requestAnimationFrame(frame);
      }
    });
  }
}

// Tiny rose-gold and lilac starbursts follow real mouse movements, then fade away.
// No continuously running animation, no hit-testing interference, and no touch trail.
if (!reduced && finePointer) {
  const sparkleCanvas = document.createElement("canvas");
  sparkleCanvas.className = "cursor-sparkles";
  sparkleCanvas.setAttribute("aria-hidden", "true");
  document.body.append(sparkleCanvas);
  const sparkleCtx = sparkleCanvas.getContext("2d");
  if (sparkleCtx) {
    const cursorDot = document.createElement("div");
    cursorDot.className = "sparkle-cursor-dot";
    cursorDot.setAttribute("aria-hidden", "true");
    document.body.append(cursorDot);
    function hideSparkleCursor() {
      cursorDot.classList.remove("active", "over-control");
      document.documentElement.classList.remove("sparkle-cursor-active");
      active = false;
      overControl = false;
      lastTarget = null;
      lastX = null;
      lastY = null;
    }
    let width = 0,
      height = 0,
      dpr = 1,
      particles = [],
      lastX = null,
      lastY = null,
      lastEmit = 0,
      frameId = 0,
      lastFrame = 0,
      dirty = null;
    let active = false,
      overControl = false,
      lastTarget = null;
    const colors = ["#e9c9b8", "#f6e4dc", "#cbb8df", "#d9bfcb"];
    const spriteSize = 48;
    const sprites = colors.map((color) =>
      [false, true].map((star) => {
        const c = document.createElement("canvas");
        c.width = c.height = spriteSize;
        const ctx = c.getContext("2d");
        ctx.translate(spriteSize / 2, spriteSize / 2);
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 9;
        ctx.beginPath();
        if (star) {
          for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4,
              r = i % 2 === 0 ? 8 : 2;
            const x = Math.cos(a) * r,
              y = Math.sin(a) * r;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.closePath();
        } else ctx.arc(0, 0, 3, 0, Math.PI * 2);
        ctx.fill();
        return c;
      }),
    );
    function clearTrail() {
      if (dirty) {
        sparkleCtx.clearRect(
          dirty.left,
          dirty.top,
          dirty.right - dirty.left,
          dirty.bottom - dirty.top,
        );
        dirty = null;
      }
    }
    function sizeSparkles() {
      width = innerWidth;
      height = innerHeight;
      dpr = Math.min(devicePixelRatio || 1, 1.25);
      sparkleCanvas.width = Math.round(width * dpr);
      sparkleCanvas.height = Math.round(height * dpr);
      sparkleCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = [];
      dirty = null;
      lastX = null;
      lastY = null;
    }
    function addSpark(x, y) {
      if (particles.length >= 86) particles.shift();
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 27,
        vy: -12 - Math.random() * 19,
        age: 0,
        life: 440 + Math.random() * 350,
        size: 2.0 + Math.random() * 3.4,
        turn: (Math.random() - 0.5) * 1.5,
        angle: (Math.random() * Math.PI) / 2,
        sprite:
          sprites[Math.floor(Math.random() * sprites.length)][
            Math.random() > 0.28 ? 1 : 0
          ],
      });
    }
    function paintSparkles(now) {
      const dt = lastFrame ? Math.min(40, now - lastFrame) : 16;
      lastFrame = now;
      clearTrail();
      particles = particles.filter((p) => p.age < p.life);
      let l = Infinity,
        t = Infinity,
        r = -Infinity,
        b = -Infinity;
      for (const p of particles) {
        p.age += dt;
        p.x += (p.vx * dt) / 1000;
        p.y += (p.vy * dt) / 1000;
        p.angle += (p.turn * dt) / 1000;
        const life = p.age / p.life,
          alpha = Math.max(0, Math.min(1, life * 7) * (1 - life)) * 0.96;
        const radius = p.size * (1 - 0.55 * life),
          size = (radius * spriteSize) / 8;
        sparkleCtx.save();
        sparkleCtx.translate(p.x, p.y);
        sparkleCtx.rotate(p.angle);
        sparkleCtx.globalAlpha = alpha;
        sparkleCtx.drawImage(p.sprite, -size / 2, -size / 2, size, size);
        sparkleCtx.restore();
        const pad = size * 0.75 + 2;
        l = Math.min(l, p.x - pad);
        t = Math.min(t, p.y - pad);
        r = Math.max(r, p.x + pad);
        b = Math.max(b, p.y + pad);
      }
      if (particles.length) {
        dirty = {
          left: Math.floor(l),
          top: Math.floor(t),
          right: Math.ceil(r),
          bottom: Math.ceil(b),
        };
        frameId = requestAnimationFrame(paintSparkles);
      } else {
        frameId = 0;
        lastFrame = 0;
      }
    }
    addEventListener("resize", sizeSparkles, { passive: true });
    sizeSparkles();
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const x = e.clientX,
          y = e.clientY,
          now = performance.now();
        cursorDot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        if (!active) {
          active = true;
          cursorDot.classList.add("active");
          document.documentElement.classList.add("sparkle-cursor-active");
        }
        if (lastTarget !== e.target) {
          lastTarget = e.target;
          const next =
            e.target instanceof Element &&
            !!e.target.closest(
              'a,button,input,textarea,select,[role="button"]',
            );
          if (next !== overControl) {
            overControl = next;
            cursorDot.classList.toggle("over-control", next);
          }
        }
        if (lastX === null) {
          lastX = x;
          lastY = y;
          addSpark(x, y);
        } else {
          const dx = x - lastX,
            dy = y - lastY,
            distance = Math.hypot(dx, dy);
          if (distance < 4 || now - lastEmit < 16) return;
          const count = Math.min(5, Math.max(1, Math.floor(distance / 13)));
          for (let i = 1; i <= count; i++) {
            const f = i / count;
            addSpark(x - dx * (1 - f), y - dy * (1 - f));
          }
          lastX = x;
          lastY = y;
        }
        lastEmit = now;
        if (!frameId) frameId = requestAnimationFrame(paintSparkles);
      },
      { passive: true },
    );
    document.addEventListener("pointerleave", hideSparkleCursor);
    window.addEventListener("blur", hideSparkleCursor);
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType !== "mouse") hideSparkleCursor();
      },
      { passive: true },
    );
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        hideSparkleCursor();
        particles = [];
        if (frameId) cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrame = 0;
        clearTrail();
      }
    });
  }
}

// Fix sparkle cursor inside project details modal
(() => {
  const modal = document.querySelector("#projectDialog");
  const trail = document.querySelector(".cursor-sparkles");
  const dot = document.querySelector(".sparkle-cursor-dot");

  if (!modal || !trail || !dot) return;

  const layer = document.createElement("div");
  layer.setAttribute("popover", "manual");

  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    margin: "0",
    padding: "0",
    width: "100vw",
    height: "100vh",
    maxWidth: "none",
    maxHeight: "none",
    border: "0",
    background: "transparent",
    overflow: "visible",
    pointerEvents: "none",
  });

  modal.append(layer);

  function restoreCursor() {
    if (layer.matches(":popover-open")) {
      layer.hidePopover();
    }

    document.body.append(trail, dot);
  }

  function updateCursor() {
    if (modal.open) {
      layer.append(trail, dot);

      if (!layer.matches(":popover-open")) {
        layer.showPopover();
      }
    } else {
      restoreCursor();
    }
  }

  new MutationObserver(updateCursor).observe(modal, {
    attributes: true,
    attributeFilter: ["open"],
  });

  modal.addEventListener("close", restoreCursor);
})();
