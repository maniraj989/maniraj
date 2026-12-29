export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
  features?: string[];
}

export const projectsData: Project[] = [
  {
    id: "mm-agro",
    title: "MM-Agro",
    description:
      "Agricultural inventory management and Point of Sale (POS) system built to replace manual registers with real-time sales tracking, Khata credit ledgers, low-stock alerts, and live stock valuation.",
    image: "/images/project-mm-agro.png",
    technologies: ["PostgreSQL", "Inventory System", "POS", "Analytics"],
    liveUrl: "https://mm-agro.vercel.app/",
    githubUrl: "https://github.com/maniraj989",
    featured: true,
    features: [
      "Cross-counter Point of Sale (POS) and sales register",
      "Live inventory valuation and low-stock alert thresholds",
      "Customer Khata credit sales and receivables ledger",
      "Real-time database synchronization and reporting",
    ],
  },
  {
    id: "eguru-nepal",
    title: "eGuru Nepal",
    description:
      "Online learning platform for Nepalese students featuring live interactive classrooms, board curriculum PDF notes, and real-time student progress tracking.",
    image: "/images/project-eguru-nepal.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    liveUrl: "https://egurunp.vercel.app/",
    githubUrl: "https://github.com/maniraj989/eguru",
    features: [
      "Live interactive classrooms and 1-click launch",
      "Board curriculum notes and exam preparation",
      "Real-time student progress tracking",
      "Clean responsive learning management dashboard",
    ],
  },
  {
    id: "mm-digital-garage",
    title: "MM Digital Garage",
    description:
      "Digital strategy, UI/UX design, and web engineering agency website built for performance and conversion-focused client engagement.",
    image: "/images/project-mm-digital-garage.png",
    technologies: ["Next.js", "UI/UX Design", "Digital Strategy"],
    liveUrl: "https://www.mmdigitalgarage.tech/",
    githubUrl: "https://github.com/maniraj989",
    features: [
      "Custom digital brand identity and UX design",
      "Full-stack web engineering and development",
      "Performance marketing and growth strategy",
      "Measurable conversion-focused architecture",
    ],
  },
  {
    id: "jeerey-restaurant",
    title: "Jeerey Restaurant",
    description:
      "Fine dining restaurant web application with an interactive culinary menu, online table reservation booking, and direct WhatsApp inquiries.",
    image: "/images/project-jeerey-restaurant.png",
    technologies: ["Responsive Design", "Web UI", "Reservations", "WhatsApp API"],
    liveUrl: "https://jeeray.vercel.app/",
    githubUrl: "https://github.com/maniraj989",
    features: [
      "Interactive restaurant food and beverages menu",
      "Direct online table reservation system",
      "Atmospheric fine-dining gallery showcase",
      "Instant WhatsApp concierge customer support",
    ],
  },
];
