export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  gradient: string;
  accent: string;
  iconName: string;
  tech: string[];
  github?: string;
  repo?: string; // owner/name — used for live GitHub stats
  live?: string;
  appStore?: string;
  screenshots?: { src: string; alt: string }[];
  featured?: boolean;
  features: string[];
}

export const projectsData: Project[] = [
  {
    id: "deep-cut",
    title: "Deep Cut",
    category: "iOS Game",
    tagline: "Football trivia for two teams. The more obscure your answer, the more it scores.",
    description:
      "Two teams take turns naming answers from ranked football lists, where the deepest answer is worth the most. Play on one phone or in online rooms, in English or Arabic. The game checks spelling itself, and asks an LLM only when it can’t place an answer.",
    gradient: "from-yellow-500/20 via-amber-500/10 to-transparent",
    accent: "#ffd23f",
    iconName: "Workflow",
    tech: ["JavaScript", "SwiftUI", "Node.js", "WebSocket", "DeepSeek"],
    appStore: "https://apps.apple.com/at/app/deep-cut-football/id6832723151",
    screenshots: [
      { src: "/apps/deepcut-board.webp", alt: "Ranked list round: Premier League all-time top scorers" },
      { src: "/apps/deepcut-xi.webp", alt: "Mystery XI round: name the club from its line-up" },
      { src: "/apps/deepcut-arabic.webp", alt: "The same ranked list round in Arabic, laid out right to left" },
    ],
    features: [
      "179 categories, from ranked lists and career paths to Mystery XI line-ups",
      "Online rooms over WebSocket, joined with an invite link and no account",
      "Spelling-tolerant name matching, with an LLM as the backup judge",
      "Full Arabic interface, laid out right to left",
      "Playable offline on one phone: every list ships inside the app",
      "End-to-end mobile tests that play the game the way a person would",
    ],
  },
  {
    id: "hummel-vitrine",
    title: "Hummel Vitrine",
    category: "iOS App",
    tagline: "A display cabinet for your pocket.",
    description:
      "A catalogue and collection manager for Hummel figurine collectors. It shows what they own, what it’s worth and what’s still missing. Independent collector’s tool, not affiliated with M.I. Hummel or Goebel.",
    gradient: "from-orange-500/20 via-amber-500/10 to-transparent",
    accent: "#e9b777",
    iconName: "BookOpen",
    tech: ["Next.js", "React", "TypeScript", "Capacitor", "Tailwind CSS"],
    appStore: "https://apps.apple.com/at/app/hummel-vitrine/id6759535725",
    screenshots: [
      { src: "/apps/hummel-catalog.webp", alt: "Catalogue view with owned and wishlist figurines" },
      { src: "/apps/hummel-statistics.webp", alt: "Statistics view with collection value and most expensive pieces" },
    ],
    features: [
      "1,493 figurines with HUM numbers, sizes and collections",
      "Purchase price, date and place for every piece, with a wishlist",
      "Collection statistics: total value, completeness and most expensive pieces",
      "German and English, including the figurines’ names",
      "No account and no ads: the collection stays on the phone",
      "End-to-end tests on iOS and Android",
    ],
  },
  {
    id: "thesis-partner",
    title: "Thesis Partner",
    category: "LLM Application",
    tagline: "A Claude-powered co-pilot for writing a Masters thesis.",
    description:
      "Local web app that turns a thesis into a binder-style workspace: paste a section and get APA analysis via Claude plus a GPTZero AI-scan, check theme fit against every saved draft, and chat with a persistent “thesis memory”.",
    gradient: "from-amber-500/20 via-yellow-500/10 to-transparent",
    accent: "#ffb000",
    iconName: "BookOpen",
    tech: ["Python", "FastAPI", "Claude API", "GPTZero", "HTML", "CSS"],
    github: "https://github.com/khaled-yousef-TV/ThesisPartner",
    repo: "khaled-yousef-TV/ThesisPartner",
    features: [
      "Binder-style navigation — each section page shows its latest analyzed draft",
      "Paste-and-analyze: APA feedback via Claude, AI-content scan via GPTZero",
      "On-demand theme fit across all saved section drafts",
      "Thesis memory: paste context once, then chat against it",
      "Research brief generation",
    ],
  },
  {
    id: "selenium-deepeval",
    title: "Selenium × DeepEval",
    category: "LLM Testing Framework",
    tagline: "Bringing real QA rigor to LLM-powered features.",
    description:
      "A bilingual testing framework: Java Selenium drives the UI and captures LLM responses, a Python FastAPI service scores them with Gemini across 7 evaluation metrics — accuracy, relevancy, coherence, hallucination, faithfulness, compliance and toxicity.",
    gradient: "from-teal-500/20 via-cyan-500/10 to-transparent",
    accent: "#00e5c7",
    iconName: "TestTube",
    tech: ["Java", "Selenium", "Python", "FastAPI", "DeepEval", "Gemini"],
    github: "https://github.com/khaled-yousef-TV/selenium-deepEval-JavaPython",
    repo: "khaled-yousef-TV/selenium-deepEval-JavaPython",
    features: [
      "7 evaluation metrics: accuracy, relevancy, coherence, hallucination, faithfulness, compliance, toxicity",
      "Java Selenium → Python FastAPI bridge over HTTP",
      "Dark-themed web testing console for manual runs",
      "Custom compliance rules: must-contain / must-not-contain terms",
      "Per-metric scores with explanations, pass/fail verdicts",
    ],
  },
  {
    id: "ai-test-generator",
    title: "AI Test Case Generator",
    category: "AI-Powered QA",
    tagline: "From user story to test suite in one prompt.",
    description:
      "Generates comprehensive test cases from user stories, requirements or acceptance criteria using LLMs — with smart edge-case detection, Gherkin/BDD or pytest output, and requirements pulled straight from Jira.",
    gradient: "from-lime-500/20 via-green-500/10 to-transparent",
    accent: "#aaff00",
    iconName: "Sparkles",
    tech: ["Python", "Gemini", "LangChain", "Pytest", "Jira API"],
    github: "https://github.com/khaled-yousef-TV/ai-test-generator",
    repo: "khaled-yousef-TV/ai-test-generator",
    features: [
      "Convert user stories into detailed test cases",
      "Smart edge-case detection for scenarios humans miss",
      "Multiple output formats: Gherkin/BDD, pytest, plain text",
      "Jira integration — pull requirements directly from tickets",
      "Coverage analysis across the generated suite",
    ],
  },
];
