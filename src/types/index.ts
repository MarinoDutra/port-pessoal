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
  /** Rótulo curto ao lado do item (ex.: período do curso) */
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

/** Cor de um projeto, usada só nos detalhes (linha, ícone, etiqueta e links) */
export interface Accent {
  /** Cor viva da marca do projeto: linha do topo e fundo suave do ícone */
  line: string;
  /** Tom com contraste para texto no tema claro */
  text: string;
  /** Tom com contraste para texto no tema escuro */
  textDark: string;
}

export type ProjectIconName = "folha" | "cartao" | "trofeu" | "pata" | "cabide" | "broto" | "lampada";

export interface Project {
  accent: Accent;
  icon: ProjectIconName;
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

/** Projeto em destaque, com telas, no topo da seção de projetos */
export interface FeaturedProject {
  accent: Accent;
  icon: ProjectIconName;
  name: string;
  status: string;
  description: string;
  highlights: { title: string; description: string }[];
  technologies: string[];
  desktopImage: string;
  desktopAlt: string;
  mobileImage: string;
  mobileAlt: string;
  imageNote: string;
  ctaLabel: string;
  ctaMessage: string;
}

export interface BusinessService {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Business {
  accent: Accent;
  icon: ProjectIconName;
  name: string;
  /** Etiqueta curta no topo da seção */
  status: string;
  title: string;
  description: string;
  instagram: string;
  instagramLabel: string;
  services: BusinessService[];
}
