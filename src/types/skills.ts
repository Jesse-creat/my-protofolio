
export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "Tools" | "Testing";
  icon?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: Skill[];
}
