export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  features?: string[];
}

export const projectsData: Project[] = [
  {
    id: "mm-agro",
    title: "MM-Agro",
    category: "Inventory & POS System",
    description:
      "Agricultural inventory management and Point of Sale (POS) system built to replace manual registers with real-time sales tracking, Khata credit ledgers, low-stock alerts, and live stock valuation.",
    image: "/images/project-mm-agro.png",
    technologies: ["PostgreSQL", "Inventory System", "POS", "Analytics"],
    liveUrl: "https://mm-agro.vercel.app/",
    githubUrl: "https://github.com/maniraj989",
    features: [
      "Cross-counter Point of Sale (POS) and sales register",
      "Live inventory valuation and low-stock alert thresholds",
      "Customer Khata credit sales and receivables ledger",
      "Real-time database synchronization and reporting",
    ],
  },
  {
    id: "belivius-pharmacy",
    title: "Belivius Pharmacy",
    category: "Pharmacy Inventory Management Software",
    description:
      "Pharmacy inventory management software designed to organize pharmaceutical stock and simplify inventory operations.",
    image: "/images/project-belivius-pharmacy.png",
    technologies: ["Inventory System", "Billing & POS", "Dashboard UI"],
  },
  {
    id: "bloodbeacon",
    title: "BloodBeacon",
    category: "Healthcare & Blood Donation Platform",
    description:
      "Healthcare web application connecting hospitals with nearby eligible blood donors through donor registration, AI-based matching, and WhatsApp alerts.",
    image: "/images/project-bloodbeacon.png",
    technologies: ["Web Application", "Donor Registry", "WhatsApp Alerts"],
    liveUrl: "https://bloodbeacon.onrender.com/",
  },
  {
    id: "mm-digital-garage",
    title: "MM Digital Garage",
    category: "Digital Agency",
    description:
      "A digital agency website showcasing digital strategy, creative design, technology services, and business solutions.",
    image: "/images/project-mm-digital-garage.jpg",
    technologies: ["Next.js", "UI/UX Design", "Digital Strategy"],
    liveUrl: "https://www.mmdigitalgarage.tech/",
  },
  {
    id: "musafir-nepal",
    title: "Musafir Nepal",
    category: "Travel & Tourism",
    description:
      "A travel agency website designed to promote Nepal's destinations, travel experiences, and tourism services.",
    image: "/images/project-musafir-nepal.jpg",
    technologies: ["Next.js", "Responsive Design", "Travel UI"],
    liveUrl: "https://www.musafirnepal.com/",
  },
  {
    id: "vivanta-resort",
    title: "Vivanta Resort",
    category: "Hospitality",
    description:
      "A premium hospitality website inspired by Mithila heritage, showcasing resort experiences and accommodation.",
    image: "/images/project-vivanta-resort.jpg",
    technologies: ["Next.js", "Responsive Design", "Hospitality UI"],
    liveUrl: "https://vivanta-resort.vercel.app/",
  },
  {
    id: "rr-books",
    title: "R&R Books",
    category: "Online Bookstore",
    description:
      "An online bookstore website designed to provide an accessible digital book browsing and shopping experience.",
    image: "/images/project-rr-books.jpg",
    technologies: ["Next.js", "E-Commerce UI", "Catalog Search"],
    liveUrl: "https://www.randrbooksstore.com.np/",
  },
];
