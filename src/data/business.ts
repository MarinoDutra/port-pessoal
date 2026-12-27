import { Business } from "@/types";

export const business: Business = {
  name: "Mardut",
  status: "Meu negócio",
  icon: "lampada",
  accent: { line: "#003d1f", text: "#003d1f", textDark: "#e3b565" },
  title: "Estou começando a Mardut",
  description:
    "É o meu negócio de lojas virtuais, chatbots e pagamentos integrados para quem vende no varejo e no atacado. Cada serviço resolve um problema comum de quem ainda atende tudo na mão.",
  instagram: "https://www.instagram.com/mardut.dev",
  instagramLabel: "@mardut.dev",
  services: [
    {
      name: "Lojas virtuais",
      description: "O cliente vê foto, preço e tamanho sozinho, a qualquer hora.",
      image: "/mardut/loja.webp",
      imageAlt: "Arte da Mardut: Seu cliente precisa te chamar para saber o preço?",
    },
    {
      name: "Chatbots",
      description: "Respondem preço, prazo e estoque na hora, até de madrugada.",
      image: "/mardut/chatbot.webp",
      imageAlt: "Arte da Mardut: Sua loja ainda responde cliente no braço?",
    },
    {
      name: "Pagamentos integrados",
      description: "O Pix é confirmado e o pedido muda para pago, sem print.",
      image: "/mardut/pagamento.webp",
      imageAlt: "Arte da Mardut: Você ainda pede o comprovante para ver se o Pix caiu?",
    },
    {
      name: "Portais de atacado",
      description: "O cliente vê o preço dele e monta o pedido sozinho.",
      image: "/mardut/atacado.webp",
      imageAlt: "Arte da Mardut: Seu cliente de atacado ainda manda pedido em foto de papel?",
    },
  ],
};
