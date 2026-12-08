
import type { SkillGroup } from "@/types/skills";

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Development",
    description: "Building modern and responsive user interfaces.",
    skills: [
      { name: "React", category: "Frontend" },
      { name: "Next.js", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "Flutter", category: "Frontend" },
    ],
  },
  {
    title: "Backend Development",
    description: "Developing application logic and API integration.",
    skills: [
      { name: "Laravel", category: "Backend" },
      { name: "PHP", category: "Backend" },
      { name: "Java Spring Boot", category: "Backend" },
      { name: "RESTful API", category: "Backend" },
      { name: "MySQL", category: "Backend" },
      { name: "PostgreSQL", category: "Backend" },
    ],
  },
  {
    title: "Testing & Quality Assurance",
    description: "Ensuring software quality through systematic testing.",
    skills: [
      { name: "Black-Box Testing", category: "Testing" },
      { name: "Unit Testing", category: "Testing" },
      { name: "UAT", category: "Testing" },
      { name: "Vitest", category: "Testing" },
    ],
  },
];
