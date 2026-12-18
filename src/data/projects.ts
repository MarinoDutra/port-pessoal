import { Project } from "@/types";

// Dica: preencha githubUrl com o link do repositório de cada projeto
// e demoUrl com o link publicado, se houver. Links vazios não aparecem.
export const projects: Project[] = [
  {
    name: "CANFEL",
    badge: "Artigo científico",
    description:
      "Plataforma web para gestão de ONGs de proteção animal: cadastro de animais, tutores, voluntários, lares temporários e adoções. Migrei o sistema de PHP para Java com Spring Boot, reestruturando o projeto em camadas, recriando as telas em Thymeleaf e implementando autenticação com Spring Security. O projeto resultou em um artigo científico.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Thymeleaf", "MySQL", "PHP"],
    demoUrl: "https://canfel.netlify.app/",
  },
  {
    name: "Loja Elegância de Mulher",
    badge: "Cliente real",
    description:
      "Loja virtual de moda feminina com vitrine por categorias, escolha de cor e tamanho, carrinho e contato pelo WhatsApp. Inclui um painel administrativo com login, onde a dona da loja cadastra peças, preços, cores e fotos sozinha, com os dados salvos no Supabase.",
    technologies: ["HTML", "CSS", "JavaScript", "Supabase", "Netlify"],
    demoUrl: "https://eleganciademulher.netlify.app",
  },
  {
    name: "Site da Seeds Tecnologia",
    description:
      "Site institucional da Empresa Júnior de tecnologia da Universidade Ceuma, desenvolvido com React e TypeScript.",
    technologies: ["React", "TypeScript"],
    demoUrl: "https://seedstecnologia.vercel.app/",
  },
];
