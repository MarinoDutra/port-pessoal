import { FeaturedProject, Project } from "@/types";

export const featuredProject: FeaturedProject = {
  name: "Gestão Nutricional",
  icon: "folha",
  accent: { line: "#2f8449", text: "#28733f", textDark: "#86d19b" },
  status: "Em fase de testes",
  description:
    "Uma plataforma que criei para nutricionistas acompanharem o paciente entre uma consulta e outra. São dois sistemas ligados pelo mesmo banco: o painel da nutricionista e o aplicativo do paciente, que abre no navegador e pode ser instalado no celular.",
  highlights: [
    {
      title: "No painel",
      description: "A nutricionista cadastra pacientes, monta o plano alimentar com substituições e vê o que foi cumprido nos últimos 7 dias.",
    },
    {
      title: "No celular",
      description: "O paciente recebe o lembrete na hora da refeição, marca o que comeu e registra a água do dia.",
    },
    {
      title: "Por baixo",
      description: "Regras de acesso no banco separam os dados de cada conta, com testes automáticos e verificação em duas etapas.",
    },
  ],
  technologies: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "PWA", "Playwright"],
  desktopImage: "/projetos/gestao-nutricional-painel.webp",
  desktopAlt: "Painel da nutricionista com resumo de pacientes, planos e atividades recentes",
  mobileImage: "/projetos/gestao-nutricional-aplicativo.webp",
  mobileAlt: "Aplicativo do paciente com a próxima refeição e as refeições do dia",
  imageNote: "Telas reais da plataforma, com dados fictícios.",
  ctaLabel: "É nutricionista? Fale comigo",
  ctaMessage: "Oi, Marino! Vi a Gestão Nutricional no seu portfólio e quero conhecer.",
};

// As cores vêm da marca de cada projeto. Roxo na Seeds e marrom na CANFEL são escolha do Marino.
// Dica: preencha githubUrl com o link do repositório de cada projeto
// e demoUrl com o link publicado, se houver. Links vazios não aparecem.
export const projects: Project[] = [
  {
    name: "Incode Tech School – Gateway de pagamento",
    icon: "cartao",
    accent: { line: "#17fc91", text: "#0b7547", textDark: "#17fc91" },
    badge: "Pagamentos",
    description:
      "Matrícula online com pagamento para o curso de extensão em programação da Incode Tech School, da Oxygeni com a Universidade Ceuma. Fizemos a integração com a API do Mercado Pago para receber por Pix, boleto e cartão de crédito em até 6x, e trabalhei no banco de dados que guarda as matrículas e os pagamentos.",
    technologies: ["Next.js", "API do Mercado Pago", "Pix", "Boleto", "Cartão de crédito", "Banco de dados"],
    demoUrl: "https://incode-tech-school.com.br/",
  },
  {
    name: "CampBrawl",
    icon: "trofeu",
    accent: { line: "#a3e635", text: "#456f0d", textDark: "#a3e635" },
    badge: "No ar",
    description:
      "Plataforma para organizar campeonatos de Brawl Stars entre amigos, feita para usar no celular. O organizador cria o campeonato, recebe as inscrições por link ou código, sorteia os times e os mapas, e o site gera o chaveamento ou os pontos corridos com resultados ao vivo. O chaveamento pode ser baixado como imagem para compartilhar. Tem login com verificação em duas etapas, regras de acesso no banco de dados e registro de auditoria.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    demoUrl: "https://campbrawl.vercel.app/",
  },
  {
    name: "CANFEL",
    icon: "pata",
    accent: { line: "#8b4a1f", text: "#7a3f18", textDark: "#b07f5c" },
    badge: "Artigo científico",
    description:
      "Plataforma web para gestão de ONGs de proteção animal: cadastro de animais, tutores, voluntários, lares temporários e adoções. Migrei o sistema de PHP para Java com Spring Boot, reestruturando o projeto em camadas, recriando as telas em Thymeleaf e implementando autenticação com Spring Security. O projeto resultou em um artigo científico.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Thymeleaf", "MySQL", "PHP", "Netlify"],
    demoUrl: "https://canfel.netlify.app/",
  },
  {
    name: "Loja Elegância de Mulher",
    icon: "cabide",
    accent: { line: "#c9a15a", text: "#8a6224", textDark: "#d8b46a" },
    badge: "Cliente real",
    description:
      "Loja virtual de moda feminina com vitrine por categorias, escolha de cor e tamanho, carrinho e contato pelo WhatsApp. Inclui um painel administrativo com login, onde a dona da loja cadastra peças, preços, cores e fotos sozinha, com os dados salvos no Supabase.",
    technologies: ["HTML", "CSS", "JavaScript", "Supabase", "Netlify"],
    demoUrl: "https://eleganciademulher.netlify.app",
  },
  {
    name: "Site da Seeds Tecnologia",
    icon: "broto",
    accent: { line: "#9333ea", text: "#7e22ce", textDark: "#c084fc" },
    badge: "No ar",
    description:
      "Site institucional da Seeds Tecnologia, software house da Universidade Ceuma, com seções de serviços, portfólio, diretoria e eventos, além de um assistente virtual para dúvidas frequentes. Como gestor de projetos, montei o repositório da equipe: CI com GitHub Actions, revisão por Pull Request e branch principal protegida.",
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "GitHub Actions", "Vercel"],
    githubUrl: "https://github.com/MarinoDutra/site-seeds",
    demoUrl: "https://seedstecnologia.vercel.app/",
  },
];
