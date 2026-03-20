export const WHATSAPP_NUMBER = "5531985564867"; // Substitua pelo número real com DDI e DDD, sem espaços ou símbolos
export const INSTAGRAM_LINK = "https://instagram.com/segredoscaseirosgrill"; // Substitua pelo link real

export const generateWhatsAppLink = (message: string) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

export const PRODUCTS = [
  {
    id: "tradicional",
    name: "Linguiça Tradicional",
    description: "A clássica receita de família, com temperos selecionados e carne de primeira. Sabor autêntico e inconfundível.",
    image: "/tradicional.png",
    whatsappMessage: "Olá! Vim pelo site e quero pedir a Linguiça Tradicional."
  },
  {
    id: "queijo",
    name: "Recheada com Queijo",
    description: "Nossa linguiça artesanal recheada com pedaços generosos de queijo provolone que derretem na brasa.",
    image: "/queijo.png",
    whatsappMessage: "Olá! Vim pelo site e quero pedir a Linguiça Recheada com Queijo."
  },
  {
    id: "bacon",
    name: "Recheada com Bacon",
    description: "Para os amantes de sabores intensos. Carne suína selecionada com cubos de bacon defumado artesanalmente.",
    image: "/bacon.png",
    whatsappMessage: "Olá! Vim pelo site e quero pedir a Linguiça Recheada com Bacon."
  },
  {
    id: "pimenta",
    name: "Pimenta Biquinho",
    description: "O equilíbrio perfeito entre o sabor da carne e o toque adocicado e aromático da pimenta biquinho.",
    image: "/biquinho.png",
    whatsappMessage: "Olá! Vim pelo site e quero pedir a Linguiça com Pimenta Biquinho."
  },
  {
    id: "alho",
    name: "Linguiça de Alho",
    description: "Para quem aprecia um sabor marcante. Preparada com alho fresco e temperos especiais que realçam a carne.",
    image: "/alho.png",
    whatsappMessage: "Olá! Vim pelo site e quero pedir a Linguiça de Alho."
  }
];

export const DIFFERENTIALS = [
  {
    title: "Produção Artesanal",
    description: "Feitas à mão, com cuidado e dedicação em cada detalhe.",
    icon: "ChefHat"
  },
  {
    title: "Receita Caseira",
    description: "Segredos de família que garantem um sabor único e memorável.",
    icon: "BookOpen"
  },
  {
    title: "Ingredientes Selecionados",
    description: "Carnes nobres e temperos frescos de altíssima qualidade.",
    icon: "Beef"
  },
  {
    title: "Sabores Irresistíveis",
    description: "Recheios generosos que transformam a experiência do seu churrasco.",
    icon: "Flame"
  },
  {
    title: "Sabor de Verdade",
    description: "Sem conservantes artificiais, apenas o sabor puro da boa charcutaria.",
    icon: "Star"
  },
  {
    title: "Atendimento Rápido",
    description: "Peça direto pelo WhatsApp com facilidade e comodidade.",
    icon: "MessageCircle"
  }
];
