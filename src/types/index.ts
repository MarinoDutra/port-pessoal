export interface Skill {
  name: string;
  level: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface EducationItem {
  institution: string;
  course: string;
  period: string;
  description?: string;
}

export interface Certificate {
  id: string;
  name: string;
  institution: string;
  date: string;
  image: string;
  verificationUrl: string;
}

export interface Hobby {
  name: string;
  description: string;
  image: string;
}

export interface BloodDonation {
  title: string;
  bloodType: string;
  description: string;
  image: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  whatsapp: string;
  whatsappLabel: string;
  instagram: string;
  instagramLabel: string;
}

export interface Profile {
  name: string;
  headline: string;
  intro: string;
  about: string;
  photo: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  /** Destaque curto exibido como selo no card (ex.: "Artigo científico") */
  badge?: string;
  /** Link do repositório específico do projeto (opcional) */
  githubUrl?: string;
  /** Link do projeto publicado (opcional) */
  demoUrl?: string;
}
