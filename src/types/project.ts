
export interface Project {
  id: number;
  title: string;
  description: string;
  role?: string;
  category: string;
  technologies: string[];
  image?: string;
  year?: string;
  status?: "LIVE" | "WIP" | "COMPLETED" | "PROTOTYPE";
  githubUrl?: string;
  demo?: string;
  liveUrl?: string;
  featured?: boolean;
}

export type ProjectCategory =
  | "All"
  | "Web Development"
  | "Mobile Development"
  | "Quality Assurance";
