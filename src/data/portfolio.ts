export type BuildKey = "auction" | "ecommerce" | "edna";

export interface BuildDetail {
  key: BuildKey;
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  gradient: string;
  image: string;
  fallbackColor: string;
  scrim: string;
  tags: string[];
  bullets: string[];
  feedTitle: string;
  feedTag: string;
  feedDescription: string;
  feedIconBg: string;
}

export const SLIDE_KEYS: BuildKey[] = ["auction", "ecommerce", "edna"];

export const BUILD_DETAILS: Record<BuildKey, BuildDetail> = {
  auction: {
    key: "auction",
    tabLabel: "FastAPI Auction App",
    badge: "Internship & Project • Dec 2025 – 18 Jan 2026",
    title: "FastAPI Backend for Auction App",
    summary:
      "Scalable FastAPI backend services powering auction workflows and React Native client integration.",
    gradient: "linear-gradient(145deg, #065f46 0%, #10b981 55%, #6ee7b7 100%)",
    image: "/assets/build-auction.jpg",
    fallbackColor: "#064e3b",
    scrim:
      "linear-gradient(180deg, rgba(6, 42, 32, 0.28) 0%, rgba(6, 42, 32, 0.12) 38%, rgba(4, 24, 18, 0.84) 100%), radial-gradient(ellipse 85% 70% at 24% 86%, rgba(4, 32, 24, 0.56) 0%, rgba(4, 32, 24, 0) 75%)",
    tags: ["Python", "FastAPI", "REST APIs", "React Native Integration"],
    bullets: [
      "Designed and developed FastAPI backend services for an auction-based application.",
      "Implemented scalable RESTful APIs for auction workflows, request handling, and application data.",
      "Integrated the FastAPI backend with a React Native frontend through API communication.",
      "Focused on clear API structure, request handling, and maintainable backend implementation.",
    ],
    feedTitle: "FastAPI Auction API live",
    feedTag: "Intern",
    feedDescription: "RESTful auction workflows integrated with React Native client.",
    feedIconBg: "bg-emerald-600",
  },
  ecommerce: {
    key: "ecommerce",
    tabLabel: "Spring Boot E-Commerce",
    badge: "Backend Project • Java & Spring Boot",
    title: "Spring Boot E-Commerce Backend",
    summary:
      "Layered Controller, Service, and JPA Repository backend handling core product CRUD operations.",
    gradient: "linear-gradient(145deg, #1e3a8a 0%, #3b82f6 55%, #93c5fd 100%)",
    image: "/assets/build-ecommerce.jpg",
    fallbackColor: "#1e3a8a",
    scrim:
      "linear-gradient(180deg, rgba(14, 36, 82, 0.28) 0%, rgba(14, 36, 82, 0.12) 38%, rgba(9, 22, 54, 0.84) 100%), radial-gradient(ellipse 85% 70% at 24% 86%, rgba(10, 28, 68, 0.56) 0%, rgba(10, 28, 68, 0) 75%)",
    tags: ["Java", "Spring Boot", "JPA", "PostgreSQL", "Postman"],
    bullets: [
      "Developed a basic E-Commerce backend application using Java and Spring Boot.",
      "Designed REST APIs for core e-commerce operations including product creation, retrieval, update, and deletion.",
      "Implemented backend business logic using a layered Controller, Service, and Repository architecture.",
      "Worked with JPA-based data access and PostgreSQL/MySQL-oriented database concepts for persistent product data.",
      "Tested and validated API endpoints during backend development using API testing tools.",
    ],
    feedTitle: "Spring Boot E-Commerce",
    feedTag: "Java",
    feedDescription: "Layered Controller, Service & JPA Repository REST APIs.",
    feedIconBg: "bg-sky-600",
  },
  edna: {
    key: "edna",
    tabLabel: "E-DNA Analysis",
    badge: "Full-Stack & AI • LLM Integration",
    title: "E-DNA Analysis",
    summary:
      "Full-stack E-DNA analysis application connecting LLM-based workflows across frontend and backend.",
    gradient: "linear-gradient(145deg, #92400e 0%, #f59e0b 55%, #fde68a 100%)",
    image: "/assets/build-edna.jpg",
    fallbackColor: "#78350f",
    scrim:
      "linear-gradient(180deg, rgba(56, 26, 10, 0.28) 0%, rgba(56, 26, 10, 0.12) 38%, rgba(32, 16, 6, 0.84) 100%), radial-gradient(ellipse 85% 70% at 24% 86%, rgba(42, 20, 8, 0.56) 0%, rgba(42, 20, 8, 0) 75%)",
    tags: ["Full-Stack", "Generative AI", "LLM Integration", "React.js"],
    bullets: [
      "Contributed to problem-solving and full-stack development for an E-DNA analysis solution.",
      "Worked with LLM-based functionality and application integration to support the project workflow.",
      "Participated in implementing application features and connecting frontend and backend components.",
    ],
    feedTitle: "E-DNA Analysis (LLM)",
    feedTag: "GenAI",
    feedDescription: "Full-stack application workflow with LLM integration.",
    feedIconBg: "bg-amber-600",
  },
};

export function getWorkspaceChatReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return "Core stack: Python, Java, JavaScript/TypeScript, React.js, Next.js, Spring Boot, FastAPI, Django (Basic), PostgreSQL, JWT/RBAC, Generative AI, and Docker.";
  }
  if (q.includes("edu") || q.includes("cgpa") || q.includes("college")) {
    return "B.E. Computer Science & Engineering at Hindusthan College of Engineering and Technology (2023–2027, CGPA 8.35); 12th Standard 90%.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone")) {
    return "Email: brajinbrajin10@gmail.com | Phone: +91 9952557410 | GitHub: jacksparro-w | LinkedIn: brajin-s-j.";
  }
  return "Brajin is a Full-Stack Developer skilled in React, Next.js, Java/Spring Boot, Python/FastAPI, PostgreSQL, and Generative AI.";
}

export function generateMosaicAlphas(invert: boolean): string[] {
  const rows = 4;
  const cols = 24;
  const alphas: string[] = [];
  for (let r = 0; r < rows; r++) {
    const ratio = invert ? (rows - 1 - r) / (rows - 1) : r / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const jitter = ((r * 13 + c * 7) % 10) / 14;
      const show = ratio === 1 || ratio + jitter > 0.72;
      const alpha = ratio === 1 ? 1 : show ? 0.45 + ratio * 0.55 : 0;
      alphas.push(alpha.toFixed(2));
    }
  }
  return alphas;
}
