export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  technologies: string[];
  highlights: string[];
  engineeringNotes: string[];
  currentFocus: string;
  status: "In Development" | "Prototype" | "Completed";
  accent: "cyan" | "purple" | "pink";
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Briefly AI",
    category: "AI PRODUCTIVITY",
    description:
      "An AI-powered productivity application designed to simplify document processing, content generation and everyday workflows.",
    overview:
      "Briefly AI is a productivity application focused on making document and content workflows easier. The current build includes a working home screen and tested generation, editing and copying workflows.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    highlights: [
      "Application home screen and core interface",
      "Content generation workflow",
      "Generated content editing",
      "Copying generated content",
    ],
    engineeringNotes: [
      "Built with the Next.js App Router and TypeScript.",
      "Uses reusable React components and a consistent design system.",
      "Core generation, editing and copying workflows have been tested locally.",
    ],
    currentFocus:
      "Expanding the core productivity workflows and refining the application experience.",
    status: "In Development",
    accent: "cyan",
  },
  {
    number: "02",
    name: "Gridly",
    category: "MOBILE APPLICATION",
    description:
      "A gamified crossword puzzle application featuring interactive gameplay, puzzle progression, challenges and XP-based progression.",
    overview:
      "Gridly is a mobile crossword application combining classic puzzle solving with game-style progression. The current prototype includes an interactive crossword experience and a working puzzle completion flow.",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
    ],
    highlights: [
      "Interactive crossword grid and cell selection",
      "Across and down clue selection",
      "On-screen puzzle keyboard",
      "Answer validation and completion detection",
      "XP and progress tracking",
    ],
    engineeringNotes: [
      "Puzzle logic is separated into reusable grid and navigation utilities.",
      "Built using React Native and Expo with TypeScript.",
      "TypeScript checks currently pass without errors.",
    ],
    currentFocus:
      "Expanding the puzzle collection and developing the wider progression and challenge systems.",
    status: "Prototype",
    accent: "purple",
  },
  {
    number: "03",
    name: "JARVIS",
    category: "PERSONAL AI ASSISTANT",
    description:
      "A personal AI assistant exploring voice interaction, memory, coding assistance and computer automation.",
    overview:
      "JARVIS is a local personal assistant project designed to bring voice and text interaction, memory and multi-step assistance into one interface. The current work includes its assistant interface and animated system states.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "AI",
    ],
    highlights: [
      "Local assistant interface",
      "Idle and system standby states",
      "Listening, thinking and speaking interface states",
      "Futuristic assistant dashboard and visual feedback",
    ],
    engineeringNotes: [
      "Built using Next.js, React and TypeScript.",
      "Assistant interface includes distinct system activity states.",
      "Designed around a local-first assistant experience.",
    ],
    currentFocus:
      "Developing the voice, memory and task workflows, with user permission required for computer automation.",
    status: "In Development",
    accent: "cyan",
  },
  {
    number: "04",
    name: "Crave",
    category: "FOOD MARKETPLACE",
    description:
      "A modern food delivery marketplace concept connecting customers with restaurants through an intuitive mobile experience.",
    overview:
      "Crave is a mobile food marketplace concept inspired by modern on-demand delivery platforms. Development is currently focused on the application screens, navigation structure and visual experience before backend integration.",
    technologies: [
      "Expo",
      "React Native",
      "TypeScript",
      "NativeWind",
    ],
    highlights: [
      "Mobile application screen structure",
      "Crave visual identity and interface styling",
      "Marketplace-focused user experience",
    ],
    engineeringNotes: [
      "Built using Expo and React Native.",
      "Uses Expo Router for application navigation.",
      "NativeWind is used for styling.",
    ],
    currentFocus:
      "Refining the screens and navigation before introducing Supabase-backed application data.",
    status: "Prototype",
    accent: "pink",
  },
  {
    number: "05",
    name: "Template Foundry",
    category: "DIGITAL PRODUCTS",
    description:
      "A digital product marketplace focused on premium templates and downloadable business resources.",
    overview:
      "Template Foundry is a UK-focused digital product storefront concept centred on premium downloadable templates and business resources. The project includes initial product data integration and database testing.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
    ],
    highlights: [
      "Digital product storefront concept",
      "Initial product catalogue structure",
      "Supabase product retrieval tested",
      "Product pricing retrieval verified",
    ],
    engineeringNotes: [
      "Built using Next.js and TypeScript.",
      "Uses Supabase for product data.",
      "Database connection and initial product retrieval have been tested.",
    ],
    currentFocus:
      "Developing the storefront experience and the product purchasing and delivery journey.",
    status: "In Development",
    accent: "purple",
  },
];