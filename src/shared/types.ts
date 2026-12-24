export interface Project {
  company: string;
  name: string;
  description: string;
  longDescription: string;
  picture: string;
  technologies: string[];
  skills: string[];
  link: string | null;
  status?: 'Active' | 'Completed' | 'Archived';
  startDate?: string;
  endDate?: string;
  teamSize?: number;
  featured?: boolean;
}

export interface Skill {
  name: string;
  image: string;
  proficiency?: number; // 1-5 scale
  yearsExperience?: number;
  description?: string;
}

export interface SkillSection {
  section: string;
  skills: Skill[];
}
