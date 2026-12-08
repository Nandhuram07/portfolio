export type Project = {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  links: { live?: string; code?: string; video?: string };
};

export const projects: Project[] = [
  {
    slug: "backend-generator",
    title: "AI Backend Generator",
    tagline: "Describe a system in chat. Get a working backend.",
    problem: "Scaffolding a new backend API means hours of repetitive setup before any real feature work starts.",
    solution:
      "A chat app built on a LangGraph StateGraph. You describe your system in plain language, it detects the schema and project config, then generates an Express and MySQL backend.",
    result: "Cut API scaffolding time by ~95%, from hours to minutes.",
    stack: ["LangGraph", "Next.js", "Express", "MySQL"],
    links: {
      live: "https://mcp-one-jet.vercel.app/dashboard/generator",
      code: "https://github.com/Nandhuram07/langGraph-backend-generator",
    },
  },
  {
    slug: "khata-voice",
    title: "Khata Voice",
    tagline: "Say a bill out loud in Tamil. Get a PayPal payment request.",
    problem: "Small merchants track who owes them by hand, and typing entries in a regional language is slow.",
    solution:
      "A voice-first tracker. You speak in Tamil or English, AI turns the sentence into a structured payment entry, and PayPal sandbox handles the payment request.",
    result: "A spoken bill becomes a trackable payment request in one step, with no typing. Built for the PayPal hackathon.",
    stack: ["Voice AI", "Tamil + English", "PayPal sandbox"],
    links: {
      live: "https://khata-voice-coral.vercel.app/",
      code: "https://github.com/Nandhuram07/khata-voice",
      video: "https://youtu.be/6ZAwFUNhBEA",
    },
  },
  {
    slug: "codebase-kb",
    title: "Codebase Knowledge Base with MCP",
    tagline: "Ask what breaks before you change an endpoint.",
    problem:
      "In a React and .NET system, changing one endpoint can silently break other parts, and finding the dependencies meant searching two repos by hand.",
    solution:
      "A pipeline links a React repo (GitHub) and a .NET repo (GitLab), generates 105 markdown docs, and indexes them with OpenKB. A 6-step GitHub Actions pipeline regenerates them on every push. The query tool is exposed as an MCP server, so Claude checks downstream impact straight from a ticket.",
    result: "Developers get cross-stack impact answers in plain English, and the knowledge base stays in sync with the code. Built at 4i apps solutions.",
    stack: ["OpenKB", "MCP", "Python", "GitHub Actions", "React", ".NET"],
    links: {},
  },
];
