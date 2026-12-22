import nightingaleLogo from "./assets/projects/nightingale.jpg";
import batlogo from "./assets/projects/bat.png";
import teacherLogo from "./assets/projects/teachers.png";
import pinterestLogo from "./assets/projects/pinterest.png";
import taxLogo from "./assets/projects/tax.png";

export const LINKS = {
  github: "https://github.com/suyogzz78",
  linkedin: "https://www.linkedin.com/in/suyog-gautam-273b40315/",
  cv: "/cv.pdf",
};

// Each category becomes a sector of the skills web.
export const SkillsInfo = [
  { title: "AI / LLM", skills: ["Python", "LangChain", "RAG pipelines", "TensorFlow"] },
  { title: "ML", skills: ["NumPy", "Pandas", "scikit-learn", "Supervised learning", "Classification", "Regression"] },
  { title: "Frontend", skills: ["React", "JavaScript", "Tailwind", "Redux", "HTML / CSS"] },
  { title: "Backend", skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs"] },
  { title: "Languages", skills: ["C", "C++", "Java", "C#"] },
  { title: "Tools", skills: ["Git", "GitHub", "Postman", "VS Code"] },
];

export const journey = [
  {
    when: "Now",
    title: "AI Engineer",
    place: "Production RAG systems",
    desc: "Designing, shipping and running retrieval-augmented chatbots end to end as a solo developer.",
  },
  {
    when: "2023 — Present",
    title: "B.Sc. CSIT",
    place: "Vedas College",
    desc: "7th semester. Programming, software engineering, databases and web technologies.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI8N27U7GhzJUuqGgvp-lB7_h9-GoLnQ1o7w&s",
  },
  { when: "2077 — 2079 B.S.", title: "+2 Higher Secondary", place: "Nightingale College", desc: "Science foundation and analytical skills.", img: nightingaleLogo },
  { when: "2076 B.S.", title: "SLC", place: "Nightingale School", desc: "Where the discipline started.", img: nightingaleLogo },
];

export const featured = {
  title: "Production RAG Chatbots",
  description:
    "Retrieval-augmented chatbots running in production, built and operated solo: document ingestion, chunking and embeddings, vector search, grounded answers, and the web app around them.",
  bots: [
    { name: "Company assistant chatbot", desc: "RAG-based assistant that answers customer questions from the company's own knowledge base." },
    { name: "Domain chatbot", desc: "RAG-based chatbot that grounds every reply in retrieved source content." },
  ],
  tags: ["Python", "LangChain", "RAG", "React"],
};

export const projects = [
  {
    id: "examora",
    title: "Examora",
    kicker: "AI proctoring",
    description:
      "Exam platform with AI proctoring: ArcFace face enrollment with a head-turn liveness check, continuous identity verification, multiple-face and looking-away detection, and live admin monitoring over Socket.io.",
    tags: ["InsightFace", "FastAPI", "React", "Node.js", "Redis", "MongoDB"],
    github: "https://github.com/suyogzz78/EXAMORA-V2",
    webapp: "https://examora-v2.vercel.app/",
  },
  {
    id: "tax",
    title: "Tax Ease",
    kicker: "Hackathon",
    description: "Web app that simplifies tax calculation and helps users make better financial decisions.",
    image: taxLogo,
    tags: ["React", "JavaScript", "UI/UX"],
    github: "https://github.com/InterAsianHack025/Codeions",
  },
  {
    id: "shop",
    title: "MERN Store",
    kicker: "Full stack",
    description: "E-commerce app with JWT auth, product management, cart and order processing.",
    image: batlogo,
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/suyogzz78/EcommercesiteusingMERN",
  },
  {
    id: "pins",
    title: "Pinterest Clone",
    kicker: "Frontend",
    description: "Masonry image browsing and saving with a responsive UI.",
    image: pinterestLogo,
    tags: ["React", "JavaScript", "CSS"],
    github: "https://github.com/suyogzz78/pinterest_clone",
    webapp: "https://pinterest-clone-iota-seven.vercel.app/",
  },
  {
    id: "teacher",
    title: "Teacher Website",
    kicker: "Academic",
    description: "React platform for managing courses and educational content.",
    image: teacherLogo,
    tags: ["React", "HTML", "CSS"],
    github: "https://github.com/suyogzz78/Teacherwebsiteusingreact",
  },
];
