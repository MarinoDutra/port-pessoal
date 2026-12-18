import { Project } from "@/types";

// Dica: preencha githubUrl com o link do repositório de cada projeto
// e demoUrl com o link publicado, se houver. Links vazios não aparecem.
export const projects: Project[] = [
  {
    name: "Incode Tech School – Gateway de pagamento",
    badge: "Pagamentos",
    description:
      "Matrícula online com pagamento para o curso de extensão em programação da Incode Tech School, da Oxygeni com a Universidade Ceuma. Fizemos a integração com a API do Mercado Pago para receber por Pix, boleto e cartão de crédito em até 6x, e trabalhei no banco de dados que guarda as matrículas e os pagamentos.",
    technologies: ["Next.js", "API do Mercado Pago", "Pix", "Boleto", "Cartão de crédito", "Banco de dados"],
    demoUrl: "https://incode-tech-school.com.br/",
  },
  {
    name: "CampBrawl",
    badge: "No ar",
    description:
      "Plataforma para organizar campeonatos de Brawl Stars entre amigos, feita para usar no celular. O organizador cria o campeonato, recebe as inscrições por link ou código, sorteia os times e os mapas, e o site gera o chaveamento ou os pontos corridos com resultados ao vivo. O chaveamento pode ser baixado como imagem para compartilhar. Tem login com verificação em duas etapas, regras de acesso no banco de dados e registro de auditoria.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    demoUrl: "https://campbrawl.vercel.app/",
  },
  {
    name: "CANFEL",
    badge: "Artigo científico",
    description:
      "Plataforma web para gestão de ONGs de proteção animal: cadastro de animais, tutores, voluntários, lares temporários e adoções. Migrei o sistema de PHP para Java com Spring Boot, reestruturando o projeto em camadas, recriando as telas em Thymeleaf e implementando autenticação com Spring Security. O projeto resultou em um artigo científico.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Thymeleaf", "MySQL", "PHP", "Netlify"],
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
    badge: "No ar",
    description:
      "Site institucional da Seeds Tecnologia, software house da Universidade Ceuma. Reúne as seções de serviços, sobre, portfólio, diretoria (com perfil de cada membro em tela cheia) e eventos, além de um assistente virtual que responde dúvidas frequentes. A camada de dados já está pronta para a API em Spring Boot, com dados provisórios enquanto o back-end não entra no ar. O repositório tem CI no GitHub Actions, branch principal protegida e entrada de código só por Pull Request.",
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "GitHub Actions", "Vercel"],
    githubUrl: "https://github.com/MarinoDutra/site-seeds",
    demoUrl: "https://seedstecnologia.vercel.app/",
  },

];
