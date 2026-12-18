import { BloodDonation, Hobby } from "@/types";

export const hobbies: Hobby[] = [
  {
    name: "Escutar música",
    description:
      "Minha trilha sonora oficial para programar, pensar na vida e fingir que estou num videoclipe enquanto resolvo bugs.",
    image:
      "/hobbies/musica.jpg",
  },
  {
    name: "Ver o pôr do sol na praia",
    description:
      "Meu jeito favorito de dar pause no mundo: mar, céu colorido e aquela paz que nenhum deploy consegue quebrar.",
    image:
      "/hobbies/praia.jpg",
  },
  {
    name: "Jogar",
    description:
      "Gosto de bons desafios, partidas animadas e da sensação de que toda fase difícil é só treino para a próxima vitória.",
    image:
      "/hobbies/jogar.jpg",
  },
  {
    name: "Dormir",
    description:
      "Uma das minhas habilidades mais subestimadas: recarregar a bateria, organizar as ideias e acordar pronto para o próximo commit.",
    image:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80",
  },
];

// Destaque de doação de sangue, mostrado logo abaixo dos hobbies.
export const bloodDonation: BloodDonation = {
  title: "Doador de sangue",
  bloodType: "A+",
  description:
    "Doar sangue é o jeito mais simples que encontrei de fazer diferença na vida de alguém. Levo no máximo 15 minutos para doar e sempre saio de lá com a sensação de tempo bem usado.",
  image: "/hobbies/doacao-sangue-ceuma-2.jpg",
};
