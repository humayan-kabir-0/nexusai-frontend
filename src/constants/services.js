export const SERVICES = [
  {
    id: "ai-websites",
    icon: "◈",
    title: "AI-Powered Websites",
    description:
      "Dynamic, intelligent websites that learn from user behavior, personalize content, and convert at scale.",
    tags: ["Next.js", "Personalization", "Conversion"],
    gradient: "from-indigo-500/20 to-purple-500/10",
    accent: "#818cf8",
  },
  {
    id: "ai-agents",
    icon: "⬡",
    title: "Autonomous AI Agents",
    description:
      "Deploy intelligent agents that operate 24/7 — researching, deciding, and executing complex multi-step workflows.",
    tags: ["LangChain", "Crew AI", "Custom Logic"],
    gradient: "from-teal-500/20 to-cyan-500/10",
    accent: "#0fffc0",
  },
  {
    id: "ai-chatbots",
    icon: "◎",
    title: "Conversational AI",
    description:
      "Context-aware chatbots trained on your business data that handle support, sales, and qualification at scale.",
    tags: ["GPT-4o", "RAG", "Fine-tuning"],
    gradient: "from-blue-500/20 to-indigo-500/10",
    accent: "#60a5fa",
  },
  {
    id: "automation",
    icon: "⬔",
    title: "Workflow Automation",
    description:
      "End-to-end automation pipelines that eliminate repetitive work and connect your entire tool stack intelligently.",
    tags: ["n8n", "Zapier", "Make", "Custom"],
    gradient: "from-violet-500/20 to-pink-500/10",
    accent: "#c084fc",
  },
  {
    id: "lead-gen",
    icon: "◆",
    title: "AI Lead Generation",
    description:
      "Intelligent outreach systems that identify, qualify, and engage high-intent prospects automatically.",
    tags: ["Clay", "Apollo", "Custom Scrapers"],
    gradient: "from-amber-500/20 to-orange-500/10",
    accent: "#fbbf24",
  },
  {
    id: "saas",
    icon: "⬟",
    title: "AI SaaS Products",
    description:
      "Full-stack AI SaaS platforms from MVP to production — architecture, development, and launch.",
    tags: ["Full-Stack", "Scalable", "Production"],
    gradient: "from-emerald-500/20 to-teal-500/10",
    accent: "#34d399",
  },
  {
    id: "integrations",
    icon: "◉",
    title: "AI Integrations",
    description:
      "Seamlessly embed AI capabilities into your existing CRM, ERP, or business tools with custom integrations.",
    tags: ["API", "Webhooks", "Middleware"],
    gradient: "from-rose-500/20 to-red-500/10",
    accent: "#fb7185",
  },
  {
    id: "support",
    icon: "◌",
    title: "AI Customer Support",
    description:
      "Intelligent support systems that resolve 80% of tickets autonomously while escalating complex issues perfectly.",
    tags: ["Tickets", "Resolution", "Triage"],
    gradient: "from-sky-500/20 to-blue-500/10",
    accent: "#38bdf8",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Deep-dive into your business model, workflows, and automation opportunities.",
  },
  {
    number: "02",
    title: "AI Strategy",
    description:
      "Map the optimal AI stack and architecture for your specific use case.",
  },
  {
    number: "03",
    title: "Architecture",
    description:
      "Design scalable, maintainable systems built for production from day one.",
  },
  {
    number: "04",
    title: "Build & Integrate",
    description: "Develop with velocity. Ship in weeks, not months.",
  },
  {
    number: "05",
    title: "Deploy & Scale",
    description:
      "Production deployment with monitoring, optimization, and ongoing support.",
  },
];

export const STATS = [
  { value: "120+", label: "AI systems deployed" },
  { value: "40h", label: "Average weekly hours saved per client" },
  { value: "98%", label: "Client retention rate" },
  { value: "3.2x", label: "Average ROI in year one" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CEO, Meridian Labs",
    avatar: "SC",
    content:
      "NexusAI built our entire outreach automation stack in under 3 weeks. We went from manually sourcing 50 leads a week to 3,000+ qualified prospects hitting our pipeline daily. Genuinely transformative.",
    metric: "+5,900% pipeline growth",
  },
  {
    id: 2,
    name: "Marcus Webb",
    role: "Head of Ops, Foundry AI",
    avatar: "MW",
    content:
      "The AI support system they built handles 87% of our tickets autonomously. Our team focuses on what actually matters. The ROI was visible in the first month.",
    metric: "87% ticket auto-resolution",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Founder, Velo Commerce",
    avatar: "PS",
    content:
      'We needed an AI SaaS product shipped fast. NexusAI delivered a production-grade platform in 6 weeks that our VCs describe as "best-in-class engineering." Exceptional team.',
    metric: "Shipped in 6 weeks",
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: { monthly: 3900, annual: 3200 },
    description: "Perfect for small businesses exploring AI automation.",
    features: [
      "One AI system (chatbot or automation)",
      "Up to 3 workflow integrations",
      "Standard support (48h response)",
      "2 revision rounds",
      "30-day post-launch support",
    ],
    cta: "Start with Starter",
    highlighted: false,
  },
  {
    name: "Growth",
    price: { monthly: 9900, annual: 8200 },
    description: "For scaling teams ready to automate across departments.",
    features: [
      "Up to 4 AI systems",
      "Unlimited workflow integrations",
      "Priority support (12h response)",
      "Unlimited revisions",
      "90-day post-launch support",
      "Custom AI agent development",
      "Analytics dashboard",
    ],
    cta: "Start with Growth",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: { monthly: null, annual: null },
    description:
      "Custom scope for complex, enterprise-grade AI transformations.",
    features: [
      "Unlimited AI systems",
      "Dedicated AI architect",
      "SLA-guaranteed support (2h)",
      "White-label solutions",
      "12-month retainer option",
      "On-site workshops",
      "Security & compliance review",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: "How long does a typical AI project take?",
    answer:
      "Timelines vary by scope. A focused AI chatbot or automation workflow typically takes 2–3 weeks. A full AI SaaS product or multi-system automation stack takes 6–12 weeks. We provide a detailed timeline in your discovery call.",
  },
  {
    question: "Do I need technical knowledge to work with you?",
    answer:
      "Not at all. We translate your business problems into technical solutions. You bring the domain expertise; we bring the AI and engineering knowledge. Our process is designed for non-technical founders and operators.",
  },
  {
    question: "Which AI models and platforms do you work with?",
    answer:
      "We're model-agnostic. We work with OpenAI (GPT-4o), Anthropic (Claude), Google (Gemini), open-source models via Ollama, and custom fine-tuned models. We recommend the best fit for your use case and budget.",
  },
  {
    question: "What happens after launch?",
    answer:
      "All plans include post-launch support. We monitor performance, fix issues, and optimize based on real-world usage data. Many clients move to a monthly retainer for ongoing AI development and system improvements.",
  },
  {
    question: "Can you integrate with our existing tools?",
    answer:
      "Yes. We integrate with virtually any tool with an API: Salesforce, HubSpot, Notion, Slack, Airtable, custom databases, and more. If it has a webhook or API, we can connect it.",
  },
  {
    question: "How do you handle data privacy and security?",
    answer:
      "We follow enterprise security practices: encrypted data in transit and at rest, no training on your proprietary data without explicit consent, GDPR-compliant workflows, and optional on-premise deployment for sensitive use cases.",
  },
];

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const FOOTER_LINKS = {
  Services: [
    { label: "AI Websites", href: "#" },
    { label: "AI Agents", href: "#" },
    { label: "Chatbots", href: "#" },
    { label: "Automation", href: "#" },
    { label: "AI SaaS", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export const LOGO_MARQUEE = [
  "OpenAI",
  "Anthropic",
  "LangChain",
  "n8n",
  "Supabase",
  "Vercel",
  "Pinecone",
  "Replicate",
  "Make",
  "Clay",
  "OpenAI",
  "Anthropic",
  "LangChain",
  "n8n",
  "Supabase",
  "Vercel",
  "Pinecone",
  "Replicate",
  "Make",
  "Clay",
];
