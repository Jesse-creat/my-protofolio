import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "School Management Information System",
    category: "Full-Stack Development",
    description:
      "A website for managing and presenting school-related information in one place.",
    role: "Full-Stack Developer",
    status: "COMPLETED",
    technologies: ["React", "PHP", "MySQL", "Tailwind CSS"],
    image: "/projects/sdn-turi.png",
    githubUrl:
      "https://github.com/Jesse-creat/sdn-turi-2",
  },
  {
    id: 2,
    title: "Community Package Management System",
    category: "Software Quality Assurance",
    description:
      "A system for managing packages within a community.",
    role: "Quality Assurance",
    status: "COMPLETED",
    technologies: ["Black-Box Testing", "Unit Testing", "Vitest", "UAT"],
    image: "/projects/paket-warga.png",
    githubUrl:
      "https://github.com/Argandhi23/sistem-paket-warga",
  },
  {
    id: 3,
    title: "Go-Nesa",
    category: "Project Leadership",
    description:
      "A ride-hailing app prototype for booking transportation.",
    role: "Project Leader",
    status: "COMPLETED",
    technologies: ["Flutter", "Dart", "MongoDB"],
    image: "/projects/go-nesa.png",
    githubUrl: "https://github.com/Jesse-creat/Go-NESA",
  },
  {
    id: 4,
    title: "Bakoel Game",
    category: "Web Development",
    description:
      "A digital game storefront prototype for browsing and purchasing games.",
    role: "Web Developer",
    status: "PROTOTYPE",
    technologies: ["Java", "Spring Boot", "HTML", "CSS"],
    image: "/projects/bakoel-game.png",
    githubUrl: "https://github.com/Jesse-creat/Project-UAS",
  },
  {
    id: 5,
    title: "Smartcheck",
    category: "Frontend Development",
    description:
      "A web application prototype for comparing gadgets and purchasing products.",
    role: "Front-End Developer",
    status: "PROTOTYPE",
    technologies: ["React", "CSS", "MySQL"],
    image: "/projects/smartcheck.png",
    githubUrl: "https://github.com/faizramadhani01/kelompok-8-smartcheck",
  },
  {
    id: 6,
    title: "Layar Tancep",
    category: "Mobile Development",
    description:
      "A movie streaming app prototype for browsing, searching, and saving movies to a personal watchlist.",
    role: "Mobile Developer",
    status: "PROTOTYPE",
    technologies: ["Flutter", "Dart", "CSS"],
    image: "/projects/layar-tancep.png",
    githubUrl: "https://github.com/Jesse-creat/LayarTancep",
  },
];