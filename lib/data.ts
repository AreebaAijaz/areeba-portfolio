export const profile = {
  name: "Areeba Aijaz",
  role: "Full-Stack AI Engineer",
  tagline: "I build AI agents, automations and the full-stack apps around them.",
  /** One-sentence, answer-first summary used by search engines and AI assistants. */
  summary:
    "Areeba Aijaz is a Full-Stack AI Engineer and the CTO & Co-Founder of AivoraSoul, based in Pakistan. She builds AI agents, workflow automations and full-stack web applications for businesses worldwide.",
  email: "areebaaijaz.dev@gmail.com",
  github: "https://github.com/AreebaAijaz",
  linkedin: "https://www.linkedin.com/in/areeba-aijaz-",
  location: "Pakistan",
  timezone: "PKT (UTC+5)",
  photo: "/portrait.jpg",
  years: "2+",
  languages: ["English", "Urdu"],
  story: [
    "I'm a developer who started with the web — HTML, CSS and JavaScript — and quickly moved to shipping full Next.js products, front end to back end.",
    "Over the last two years my focus has shifted to AI: agents built with Python and the OpenAI Agents SDK, multi-agent systems wired to real tools through MCP, and automations that take repetitive work off a team's plate.",
    "Today I build end-to-end: the model logic, the APIs, the interface people actually use, and the deployment that keeps it running.",
  ],
};

/** The agency Areeba co-founded. */
export const agency = {
  name: "AivoraSoul",
  url: "https://aivorasoul.com/",
  role: "CTO & Co-Founder",
  tagline: "Intelligent Automation. Powerful Software. Digital Growth.",
  about:
    "AivoraSoul is an AI-first technology and digital agency from Pakistan that builds AI automations, custom software and its own products for clients worldwide.",
  myFocus: [
    "Technical direction and system architecture",
    "AI agents, RAG assistants and workflow automation",
    "Engineering standards, delivery and client solutions",
  ],
};

export const principles: { title: string; body: string }[] = [
  {
    title: "Spec before code",
    body: "Every serious build starts with a written spec, plan and task list. Clients see exactly what will be built before a line of code ships.",
  },
  {
    title: "Honest AI",
    body: "Agents should say 'I don't know' rather than guess. I use structured outputs, validation and guardrails so AI results can be trusted downstream.",
  },
  {
    title: "Human in the loop",
    body: "Automations handle the repetitive 90%; anything risky — payments, emails to customers, deletions — goes through a clear approval step.",
  },
  {
    title: "Ship small, ship often",
    body: "Work is delivered in milestones with live demos, so feedback comes early and nothing is a surprise at the end.",
  },
  {
    title: "Secure by default",
    body: "Secrets in environment variables, auth on every route, user isolation in the database and verified webhooks.",
  },
  {
    title: "Built to hand over",
    body: "Clean, typed code, readable docs and deployment scripts — so your team can own the system after launch.",
  },
];

export const highlights: { value: number; suffix?: string; label: string }[] = [
  { value: 2, suffix: "+", label: "Years building software" },
  { value: 30, label: "Public repositories on GitHub" },
  { value: 12, label: "Featured systems in this portfolio" },
  { value: 6, label: "n8n automation projects" },
];

export type ServiceIcon = "web" | "agent" | "flow" | "ml";

export type Service = {
  slug: string;
  title: string;
  body: string;
  icon: ServiceIcon;
  idealFor: string;
  deliverables: string[];
  useCases: string[];
  tools: string[];
  related: string[]; // project slugs
};

export const services: Service[] = [
  {
    slug: "ai-agents",
    title: "AI Agents",
    body: "Single and multi-agent systems using the OpenAI Agents SDK, tool calling, guardrails and MCP servers.",
    icon: "agent",
    idealFor: "Teams that want an assistant which actually does work — answers from your data, calls your tools and hands off to humans when needed.",
    deliverables: [
      "Agent design: roles, tools, handoffs and guardrails",
      "RAG over your documents (embeddings + vector database)",
      "MCP servers / tool integrations with your systems",
      "Structured, validated outputs (no hallucinated fields)",
      "Chat UI or API, deployed and monitored",
    ],
    useCases: ["Customer-support agents", "Document & invoice extraction", "Knowledge-base chatbots", "Internal 'AI employee' assistants"],
    tools: ["OpenAI Agents SDK", "MCP", "Qdrant", "Pydantic", "FastAPI"],
    related: ["personal-ai-employee", "physical-ai-book", "invoice-extraction-agent", "evolution-of-todo"],
  },
  {
    slug: "ai-automations",
    title: "AI Automations",
    body: "n8n workflows that connect AI to WhatsApp, Slack, Gmail, Google Calendar & Sheets, Shopify and Odoo.",
    icon: "flow",
    idealFor: "Businesses losing hours to copy-paste, slow replies or manual data entry between tools.",
    deliverables: [
      "Process mapping: what to automate and what stays human",
      "n8n workflows with AI decision steps",
      "WhatsApp / Slack / email bots",
      "Dashboards to track what the automation is doing",
      "Documentation and handover",
    ],
    useCases: ["WhatsApp booking & sales bots", "Lead scoring and routing", "E-commerce → ERP sync", "Automated reports and newsletters"],
    tools: ["n8n", "WhatsApp Cloud API", "OpenAI", "Google Workspace APIs", "Slack"],
    related: ["clinic-booking-bot", "lead-intelligence", "pharmabot", "shopify-odoo"],
  },
  {
    slug: "full-stack-apps",
    title: "Full-Stack Web Apps",
    body: "Production Next.js apps with typed APIs, auth, databases, payments and clean, responsive UI.",
    icon: "web",
    idealFor: "Founders and teams who need a real product — dashboard, SaaS, marketplace or internal tool — built and deployed.",
    deliverables: [
      "Next.js + TypeScript front end",
      "FastAPI or Next.js API back end",
      "Auth, database (Postgres / Supabase) and payments (Stripe)",
      "AI features built in, not bolted on",
      "Deployment on Vercel, Render, Docker or Kubernetes",
    ],
    useCases: ["SaaS dashboards", "Booking systems", "E-commerce stores + admin panels", "Payment APIs"],
    tools: ["Next.js", "TypeScript", "FastAPI", "Postgres", "Supabase", "Stripe"],
    related: ["glowdesk", "avion-marketplace", "stripe-api-wrapper", "evolution-of-todo"],
  },
  {
    slug: "machine-learning",
    title: "Machine Learning",
    body: "Classic ML models for prediction and anomaly detection, from notebook to insight.",
    icon: "ml",
    idealFor: "Teams with data who want predictions, fraud flags or anomaly alerts.",
    deliverables: ["Data exploration and cleaning", "Model training and evaluation", "Clear reporting of results"],
    useCases: ["Fraud detection", "Anomaly detection", "Price / demand regression"],
    tools: ["scikit-learn", "Pandas", "Jupyter", "FastAPI"],
    related: ["machine-learning"],
  },
];

export const workProcess: { title: string; body: string }[] = [
  { title: "Discover", body: "A short call or message to understand the problem, the users and what success looks like." },
  { title: "Spec & plan", body: "A written scope, architecture and milestone plan with a clear quote." },
  { title: "Build in milestones", body: "Regular demos so you can steer early. Code in your repo from day one." },
  { title: "Launch & support", body: "Deployment, documentation, handover and support after go-live." },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Who is Areeba Aijaz?",
    a: "Areeba Aijaz is a Full-Stack AI Engineer based in Pakistan with 2+ years of experience, and the CTO & Co-Founder of the AI agency AivoraSoul. She builds AI agents, n8n automations and full-stack Next.js/FastAPI applications for clients worldwide.",
  },
  {
    q: "What is Areeba's role at AivoraSoul?",
    a: "Areeba is the CTO & Co-Founder of AivoraSoul (aivorasoul.com), an AI-first technology agency from Pakistan. She leads its technical direction — AI agents, RAG assistants, workflow automation and software architecture. Clients work with her directly; for larger projects she can bring in the AivoraSoul team.",
  },
  {
    q: "What services does Areeba offer?",
    a: "AI agents (including RAG chatbots and multi-agent systems), AI workflow automations with n8n, full-stack web applications, and machine-learning models.",
  },
  {
    q: "Can you build a WhatsApp chatbot for my business?",
    a: "Yes. Areeba has built WhatsApp bots for clinic appointment booking (with live Google Calendar availability) and for a pharmaceutical distributor that replies in Roman Urdu and English.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope. Send a short brief through the contact form and you'll receive a clear quote after the requirements are understood.",
  },
  {
    q: "How long does a project take?",
    a: "Small automations can take a few days; full applications usually take a few weeks. The timeline is confirmed in the quote.",
  },
  {
    q: "Do you work with international clients remotely?",
    a: "Yes. Areeba works remotely with clients worldwide from Pakistan (PKT, UTC+5) and communicates in English and Urdu.",
  },
  {
    q: "Can you integrate AI with my existing tools?",
    a: "Usually, yes. Past integrations include WhatsApp Cloud API, Slack, Gmail, Google Calendar and Sheets, Shopify, Odoo, Stripe, Supabase and Postgres. If a tool has an API or webhook, it can typically be connected.",
  },
  {
    q: "Do you handle deployment?",
    a: "Yes — Vercel for front ends, Render for APIs, and Docker / Kubernetes with Helm for containerised systems.",
  },
];

export type Category = "AI Agents" | "Automation" | "Full-Stack" | "ML";

export type Project = {
  slug: string;
  title: string;
  short: string;
  category: Category;
  featured: boolean;
  stack: string[];
  problem: string;
  built: string[];
  highlights?: string[];
  flow?: string[];
  github?: string;
  live?: string;
};

const GH = "https://github.com/AreebaAijaz";

export const projects: Project[] = [
  {
    slug: "personal-ai-employee",
    title: "Personal AI Employee (FTE)",
    short: "A local-first AI 'Full-Time Equivalent' that watches for new work, plans it and processes it from an Obsidian vault.",
    category: "AI Agents",
    featured: true,
    stack: ["Python", "Watchdog", "Qwen Code", "Obsidian", "Agent Skills", "Playwright skill"],
    problem:
      "Small businesses drown in repetitive file and inbox work. The goal: an autonomous AI employee that picks up new tasks by itself, follows company rules, and keeps every action auditable — with a human in the loop for risky steps.",
    built: [
      "A file-system watcher (polling and real-time observer modes) built on an abstract BaseWatcher class, so new watchers (Gmail, WhatsApp) can plug in.",
      "Every dropped file is copied to the vault and turned into a structured Markdown action file with YAML front-matter, metadata, preview and a suggested-actions checklist.",
      "An Obsidian vault as the agent's memory: Dashboard, Company Handbook (rules of engagement), Plans, Done and daily logs.",
      "Qwen Code as the reasoning engine, reading /Needs_Action, writing plans to /Plans and moving finished items to /Done — with all AI behaviour packaged as Agent Skills.",
      "Folder structure designed for the next tier: Pending_Approval → Approved / Rejected for human-in-the-loop sign-off.",
    ],
    flow: ["File dropped in Inbox", "Watcher detects", "Action file created", "Agent plans", "Moves to Done", "Logged"],
    github: `${GH}/Personal-AI-Employee-FTEs`,
  },
  {
    slug: "evolution-of-todo",
    title: "Evolution of Todo — AI + Kubernetes",
    short: "A 5-phase hackathon project: a todo app evolved from a CLI into a multi-agent AI chatbot deployed on Kubernetes.",
    category: "Full-Stack",
    featured: true,
    stack: ["Next.js 15", "FastAPI", "SQLModel", "Neon Postgres", "Better Auth", "OpenAI GPT-4o", "MCP", "Docker", "Kubernetes", "Helm"],
    problem:
      "Show how one product grows from a console script into a cloud-native, AI-powered application without losing structure — using spec-driven development throughout.",
    built: [
      "Full-stack app with Better Auth (JWT sessions), user isolation on every query and a typed REST API.",
      "Natural-language task management: an orchestrator routes each message to 4 specialised sub-agents (CRUD, Query, Completion, Context).",
      "6 reusable skills (task parser, ID resolver, filter mapper, confirmation generator, error handler, context builder) and MCP tools for all database operations.",
      "Conversation history persistence and a streaming chat UI.",
      "Containerised and deployed on Minikube with a Helm chart, ConfigMap/Secrets separation, resource limits and liveness/readiness probes.",
    ],
    flow: ["User message", "Orchestrator", "4 sub-agents", "Skills", "MCP tools", "Postgres"],
    github: `${GH}/hackathon-2-todo-app`,
  },
  {
    slug: "physical-ai-book",
    title: "Physical AI Book + RAG Chatbot",
    short: "An interactive robotics textbook with a personalised RAG chatbot that answers from the book's content.",
    category: "AI Agents",
    featured: true,
    stack: ["Docusaurus 3", "FastAPI", "OpenAI", "Qdrant", "Postgres", "JWT Auth", "Render", "GitHub Actions"],
    problem:
      "Make a dense subject — ROS 2, simulation, NVIDIA Isaac and vision-language-action models — approachable, and let readers ask questions instead of searching pages.",
    built: [
      "A four-module curriculum plus capstone, built with Docusaurus and Mermaid diagrams, auto-deployed to GitHub Pages via GitHub Actions.",
      "A FastAPI backend with a retrieval-augmented chatbot: OpenAI embeddings stored in Qdrant, answers grounded in the book.",
      "User accounts with JWT auth (bcrypt hashing) and Postgres, plus a RAG personaliser that tailors answers to the reader's profile.",
      "Backend deployed on Render; built spec-first with SpecKit (specs, plans, prompt history).",
    ],
    flow: ["Reader asks", "Embed question", "Qdrant search", "Personalise", "GPT answer", "Reply"],
    github: `${GH}/ai-robotics-book`,
    live: "https://areebaaijaz.github.io/ai-robotics-book/",
  },
  {
    slug: "lead-intelligence",
    title: "Lead Intelligence System",
    short: "AI scores every inbound lead in seconds and alerts sales on Slack with talking points.",
    category: "Automation",
    featured: true,
    stack: ["n8n", "OpenAI GPT-4", "Next.js 14", "Recharts", "Google Sheets", "Slack API"],
    problem: "Sales teams lose hot leads because response takes hours and nobody knows which leads matter.",
    built: [
      "Webhook capture → AI analysis that scores leads 1–10 and detects urgency, budget signals and pain points.",
      "Instant Slack alerts for hot leads (8+) with AI-generated talking points; Google Sheets as the live database.",
      "Real-time Next.js dashboard with status tracking (Pending → Contacting → Closed), tier filters and conversion analytics.",
    ],
    highlights: ["< 10s end-to-end processing", "Zero manual data entry"],
    flow: ["Form submitted", "n8n webhook", "AI scoring", "Google Sheets", "Slack alert", "Dashboard"],
    github: `${GH}/ai-automation-workflows/tree/main/lead-intelligence`,
    live: "https://leadintelligencedashboard.vercel.app/",
  },
  {
    slug: "clinic-booking-bot",
    title: "WhatsApp Clinic Booking Agent",
    short: "Patients book appointments over WhatsApp; an AI agent checks the real calendar and confirms the slot.",
    category: "Automation",
    featured: true,
    stack: ["n8n AI Agent", "WhatsApp Cloud API", "Google Calendar API", "Google Sheets"],
    problem: "Clinic staff spend hours on back-and-forth messages just to book appointments.",
    built: [
      "An AI agent that greets patients, confirms intent and collects name, email, date and time in natural conversation.",
      "Reads Google Calendar for real availability (30-min slots, 8 patients/day) and offers free days, then times.",
      "Re-checks the calendar right before booking to prevent double-booking, then creates the event and confirms on WhatsApp.",
      "Saves patient data incrementally to Google Sheets so nothing is lost if a chat drops off.",
    ],
    flow: ["WhatsApp message", "AI agent", "Check calendar", "Confirm slot", "Book event", "Update Sheets"],
    github: `${GH}/ai-automation-workflows/tree/main/Whatsapp%20Bot`,
  },
  {
    slug: "pharmabot",
    title: "PharmaBot — WhatsApp AI",
    short: "A WhatsApp assistant for a B2B pharma distributor that answers in Roman Urdu + English.",
    category: "Automation",
    featured: true,
    stack: ["n8n", "Meta WhatsApp Cloud API", "GPT-4o-mini", "Google Sheets"],
    problem: "A distributor's team was answering the same price and stock questions on WhatsApp all day.",
    built: [
      "AI intent classification: pricing, availability or general query, plus product-name extraction.",
      "Live product lookup (price, stock, category) from a Google Sheets database.",
      "Natural replies in a Roman Urdu + English mix, sent through Meta's official Graph API.",
    ],
    flow: ["WhatsApp message", "Webhook", "AI intent", "Product lookup", "AI reply", "WhatsApp"],
    github: `${GH}/ai-automation-workflows/tree/main/PharmaBot`,
  },
  {
    slug: "invoice-extraction-agent",
    title: "Invoice Extraction Agent",
    short: "Turns messy invoice text or photos into validated JSON — without hallucinating missing fields.",
    category: "AI Agents",
    featured: true,
    stack: ["OpenAI Structured Outputs", "GPT-4o Vision", "Pydantic", "Gradio", "Render"],
    problem: "Raw LLM output is unreliable for systems that need clean, typed data from invoices.",
    built: [
      "Schema-enforced extraction of vendor, invoice number, date, line items and total from text or images.",
      "Uncertain fields are left null instead of guessed, so downstream systems can trust the data.",
      "A custom Pydantic validator flags total-vs-line-item mismatches rather than silently 'fixing' them.",
    ],
    flow: ["Invoice text / photo", "GPT-4o", "Pydantic schema", "Validation", "Clean JSON"],
    github: `${GH}/my_projects/tree/main/03-json-validated-agent`,
    live: "https://json-validated-agent.onrender.com",
  },
  {
    slug: "stripe-api-wrapper",
    title: "Production Stripe API Wrapper",
    short: "A hardened payments API: rate limiting, idempotency, retries, verified webhooks and signed relays.",
    category: "Full-Stack",
    featured: true,
    stack: ["FastAPI", "Stripe", "Redis", "Tenacity", "HMAC", "Docker"],
    problem: "Calling payment APIs directly from apps is fragile — duplicate charges, unverified webhooks and no visibility.",
    built: [
      "PaymentIntent endpoint with Pydantic validation, idempotency keys and exponential-backoff retries.",
      "Per-client rate limiting backed by Redis.",
      "Stripe webhook signature verification, then HMAC-signed relay of payment events to the client's own webhook.",
      "Structured JSON logging, /health and /metrics endpoints, and a Docker image.",
    ],
    flow: ["Client request", "Rate limit", "Stripe (idempotent)", "Webhook verified", "Signed relay"],
    github: `${GH}/my_projects/tree/main/01-Stripe-API-Wrapper`,
  },
  {
    slug: "shopify-odoo",
    title: "Shopify → Odoo ERP Automation",
    short: "Every Shopify order becomes a contact, sales order, invoice and delivery in Odoo — automatically.",
    category: "Automation",
    featured: true,
    stack: ["n8n", "Shopify Webhooks", "Odoo JSON-RPC", "Gmail SMTP"],
    problem: "Manually re-entering e-commerce orders into the ERP was slow and error-prone.",
    built: [
      "Real-time sync triggered by Shopify order webhooks, with order data normalised first.",
      "Customer de-duplication by email, then sales order creation and confirmation.",
      "Invoice generation and posting, delivery confirmation and the invoice PDF emailed to the customer.",
    ],
    flow: ["Order placed", "Normalize", "Find / create contact", "Sales order", "Invoice", "Email customer"],
    github: `${GH}/ai-automation-workflows/tree/main/E-commerce%20ERP%20Automation%20%E2%80%94%20Shopify%20to%20Odoo%20Order%20Management`,
  },
  {
    slug: "newsletter-agent",
    title: "AI Newsletter Generator",
    short: "A multi-agent pipeline that researches, writes and drafts a weekly newsletter.",
    category: "AI Agents",
    featured: true,
    stack: ["n8n", "OpenAI", "Tavily Search", "Gmail API"],
    problem: "Writing a well-researched newsletter every week takes hours of reading and formatting.",
    built: [
      "Planning agent picks the edition title and 3 key topics from fresh web research.",
      "Per-topic deep research and section-writer agents with inline, de-duplicated citations.",
      "Editor agent compiles responsive HTML and saves a Gmail draft for human review — runs weekly on a schedule.",
    ],
    flow: ["Schedule", "Research", "Plan", "Write sections", "Edit HTML", "Gmail draft"],
    github: `${GH}/ai-automation-workflows/tree/main/newsletter-generator`,
  },
  {
    slug: "avion-marketplace",
    title: "Avion Marketplace + Admin Dashboard",
    short: "A Next.js furniture e-commerce store on Sanity CMS, with cart, checkout and an order-management dashboard.",
    category: "Full-Stack",
    featured: true,
    stack: ["Next.js", "TypeScript", "Sanity CMS", "Tailwind CSS", "shadcn/ui"],
    problem: "Build a complete marketplace — storefront and back office — in a time-boxed hackathon.",
    built: [
      "Product listings and dynamic product pages powered by Sanity, with an embedded Sanity Studio.",
      "Shopping cart and checkout flow; Lighthouse-audited performance with day-by-day documentation.",
      "A separate protected admin dashboard to view, filter and update order status (Pending → Dispatched → Completed).",
    ],
    flow: ["Browse", "Product page", "Cart", "Checkout", "Order in Sanity", "Admin dashboard"],
    github: `${GH}/hackathon-2`,
    live: "https://hackathon-2-areebaaijaz.vercel.app",
  },
  {
    slug: "glowdesk",
    title: "Glowdesk",
    short: "A salon booking dashboard: staff calendar, clients, deals, payments and daily sales.",
    category: "Full-Stack",
    featured: true,
    stack: ["Next.js", "TypeScript", "Supabase", "Row-Level Security", "Vercel"],
    problem: "Salons in Pakistan still run bookings from a notebook — double bookings and lost clients follow.",
    built: [
      "Staff calendar and list views; multi-service bookings with deals and staff availability.",
      "Client history, services menu, staff levels and a daily sales report.",
      "Booking details with WhatsApp confirmation and payment tracking; database secured with Supabase row-level security.",
    ],
    github: `${GH}/glowdesk`,
  },
  {
    slug: "banking-support-agent",
    title: "Banking Support Agent",
    short: "Multi-agent bank support with handoffs and input/output guardrails.",
    category: "AI Agents",
    featured: false,
    stack: ["OpenAI Agents SDK", "Guardrails", "Handoffs", "Pydantic"],
    problem: "Support bots must route correctly and never leak or request sensitive data.",
    built: ["Main agent hands off to Loan and Fraud agents; guardrail agents block card numbers, abuse and financial advice."],
    github: `${GH}/learn-agentic-ai/tree/main/Banking_Support`,
  },
  {
    slug: "library-assistant",
    title: "Library Assistant Agent",
    short: "A tool-using agent for book search, availability, opening hours and member context.",
    category: "AI Agents",
    featured: false,
    stack: ["OpenAI Agents SDK", "Function tools", "Run context"],
    problem: "Agents should answer from tools, not assumptions.",
    built: ["Function tools, typed user context and a relevance guardrail that keeps the agent on-topic."],
    github: `${GH}/learn-agentic-ai/tree/main/Library_Assistant`,
  },
  {
    slug: "summarizer-quiz-agent",
    title: "Summarizer & Quiz Generator",
    short: "Upload a PDF or paste text; get a summary or a multiple-choice quiz.",
    category: "AI Agents",
    featured: false,
    stack: ["OpenAI Agents SDK", "Streamlit", "PDF extraction"],
    problem: "Students need a faster way to review long material.",
    built: ["Streamlit app with PDF text extraction and an agent with summarise / quiz tools."],
    github: `${GH}/summarizer_and_quiz_generator`,
  },
  {
    slug: "machine-learning",
    title: "Machine Learning Projects",
    short: "Fraud detection, Isolation Forest anomaly detection and regression models.",
    category: "ML",
    featured: false,
    stack: ["Python", "scikit-learn", "Pandas", "Jupyter"],
    problem: "Hands-on modelling across classification, regression and anomaly detection.",
    built: ["Fraud detection, Isolation Forest, linear, multivariate, logistic and random-forest regression."],
    github: `${GH}/Machine-Learning`,
  },
  {
    slug: "python-agents",
    title: "Python & Agent Lab",
    short: "17 smaller builds: agents, chatbots with auth, a FastAPI service and CLI tools.",
    category: "AI Agents",
    featured: false,
    stack: ["Python", "FastAPI", "OpenAI"],
    problem: "The foundation: many small, shipped experiments.",
    built: ["Advanced and simple agents, Q&A and authenticated chatbots, a FastAPI service and CLI tools."],
    github: `${GH}/python_projects`,
  },
  {
    slug: "early-nextjs",
    title: "Early Next.js Builds",
    short: "Scent Sphere (custom API), Blissful Bakes, coffee, furniture and weather-widget sites.",
    category: "Full-Stack",
    featured: false,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    problem: "Where the full-stack journey started.",
    built: ["Responsive marketing and product sites, a perfume catalogue with a custom API route, and a weather widget."],
    github: `${GH}/scent-sphere`,
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: "AI & Agents", items: ["OpenAI Agents SDK", "OpenAI API", "MCP", "RAG (Qdrant)", "Guardrails & Handoffs", "Structured Outputs", "Agent Skills"] },
  { group: "Automation", items: ["n8n", "WhatsApp Cloud API", "Google Calendar & Sheets", "Slack API", "Gmail API", "Shopify", "Odoo"] },
  { group: "Front End", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML / CSS"] },
  { group: "Back End & Data", items: ["Python", "FastAPI", "Pydantic", "Postgres (Neon)", "Supabase", "Redis", "Sanity", "Stripe"] },
  { group: "ML & DevOps", items: ["scikit-learn", "Pandas", "Streamlit", "Gradio", "Docker", "Kubernetes", "Helm", "Vercel", "Render"] },
];

export const marquee = [
  "Python", "Next.js", "OpenAI Agents SDK", "MCP", "n8n", "FastAPI", "TypeScript",
  "Tailwind", "Postgres", "Qdrant", "Redis", "Docker", "Kubernetes", "scikit-learn", "WhatsApp API", "Supabase", "Stripe",
];
