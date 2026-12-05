import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "School Management Information System",
    category: "Full-Stack Development",
    description:
      "A school management system designed to support school data and operational management.",
    role: "Full-Stack Developer",
    status: "COMPLETED",
    technologies: ["React", "PHP", "MySQL", "cPanel"],
    image: "/projects/sdn-turi.png",
  },
  {
    id: 2,
    title: "Community Package Management System",
    category: "Software Quality Assurance",
    description:
      "Software testing project involving functional testing, unit testing, and user acceptance testing.",
    role: "Quality Assurance",
    status: "COMPLETED",
    technologies: ["Vitest", "Black-Box Testing", "UAT"],
    image: "/projects/paket-warga.png",
  },
  {
    id: 3,
    title: "Ride-Hailing Application",
    category: "Project Leadership",
    description:
      "A simple ride-hailing application prototype developed through team collaboration.",
    role: "Project Leader",
    status: "COMPLETED",
    technologies: ["Team Leadership", "Deployment", "Presentation"],
    image: "/projects/go-nesa.png",
  },
  {
    id: 4,
    title: "Game Store Platform Prototype",
    category: "Web Development",
    description:
      "A web-based game purchasing prototype inspired by Steam.",
    role: "Web Developer",
    status: "PROTOTYPE",
    technologies: ["Java", "Spring Boot", "HTML", "CSS"],
    image: "/projects/bakoel-game.png",
  },
  {
    id: 5,
    title: "Gadget Comparison & Purchasing System",
    category: "Frontend Development",
    description:
      "A prototype for gadget comparison and purchasing with user authentication interfaces.",
    role: "Frontend Developer",
    status: "PROTOTYPE",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    image: "/projects/smartcheck.png",
  },
  {
    id: 6,
    title: "Layar Tancep",
    category: "Mobile Development",
    description:
      "A movie streaming application prototype featuring movie catalogs, search, and watchlist.",
    role: "Mobile Developer",
    status: "PROTOTYPE",
    technologies: ["Flutter", "Dart", "UI/UX"],
    image: "/projects/layar-tancep.png",
  },
];