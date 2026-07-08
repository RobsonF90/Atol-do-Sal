/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Room, Amenity, GalleryItem, Review, FaqItem } from './types';

export const POUSADA_INFO = {
  name: "Pousada Atol do Sal",
  tagline: "Sua estadia perfeita em Salinópolis começa aqui.",
  description: "Conforto, tranquilidade e excelente localização para você aproveitar o melhor da Praia do Atalaia.",
  aboutText: "A Pousada Atol do Sal é o refúgio perfeito para quem busca vivenciar a beleza exuberante de Salinópolis. Localizada estrategicamente próxima das principais atrações, unimos a hospitalidade paraense a uma infraestrutura moderna e acolhedora. Seja para descansar à beira da nossa piscina cristalina, saborear um delicioso café da manhã ou curtir a famosa Praia do Atalaia, nosso compromisso é oferecer um serviço de excelência, conforto inigualável e o melhor custo-benefício da região. Aqui, sua única preocupação será colecionar momentos inesquecíveis.",
  phone: "(91) 98861-5921",
  formattedPhone: "+5591988615921",
  email: "contato@atoldosal.com.br",
  address: "Alameda Atalaia, Qd. 12, Salinópolis - PA, Brasil",
  instagram: "https://www.instagram.com/pousadaatoldosal",
  mapsLink: "https://maps.google.com/?q=Pousada+Atol+do+Sal+Salinopolis",
};

export const ROOMS: Room[] = [
  {
    id: "suite-standard",
    name: "Suíte Standard Casal",
    description: "Espaço intimista e acolhedor, ideal para casais que buscam tranquilidade após um dia de praia.",
    longDescription: "A nossa Suíte Standard Casal oferece todo o conforto necessário para a sua estadia em Salinas. Equipada com cama de casal premium, ar-condicionado silencioso, TV de tela plana com canais a cabo e frigobar para suas bebidas. O design une elementos rústicos e modernos, proporcionando uma atmosfera relaxante de praia.",
    image: "/src/assets/images/pousada_room_standard_1783540121380.jpg",
    pricePerNight: 280,
    capacity: { adults: 2, children: 0 },
    amenities: ["Ar-condicionado Split", "Wi-Fi de Alta Velocidade", "TV de Tela Plana", "Banheiro Privativo", "Frigobar", "Secador de Cabelo", "Enxoval 100% Algodão"],
    size: "18 m²",
    bedType: "1 Cama de Casal Queen",
  },
  {
    id: "suite-tripla",
    name: "Suíte Tripla Confort",
    description: "Perfeita para pequenas famílias ou grupos de amigos, aliando praticidade e sofisticação.",
    longDescription: "Com espaço inteligente e arejado, a Suíte Tripla Confort acomoda com extrema comodidade até 3 pessoas. Possui uma cama de casal e uma cama de solteiro com colchões de alto padrão. Conta com uma mesa de apoio, banheiro privativo espaçoso, ar-condicionado e frigobar.",
    image: "/src/assets/images/pousada_room_premium_1783540136601.jpg",
    pricePerNight: 360,
    capacity: { adults: 2, children: 1 },
    amenities: ["Ar-condicionado Split", "Wi-Fi de Alta Velocidade", "TV de Tela Plana", "Banheiro Privativo", "Frigobar", "Amenities de Banho", "Mesa de Apoio"],
    size: "22 m²",
    bedType: "1 Cama de Casal + 1 Cama de Solteiro",
  },
  {
    id: "suite-master-familia",
    name: "Suíte Master Família",
    description: "Ampla, arejada e luxuosa. A melhor escolha para acomodar sua família com privacidade.",
    longDescription: "A Suíte Master Família é o nosso maior quarto, planejado para quem não abre mão do luxo e do espaço. Acomoda confortavelmente até 4 pessoas. Possui uma varanda privativa com vista para os jardins e proximidade da piscina. Completa com TV de 43\", ar-condicionado potente, frigobar e amplo banheiro.",
    image: "/src/assets/images/pousada_hero_1783540097070.jpg",
    pricePerNight: 450,
    capacity: { adults: 3, children: 1 },
    amenities: ["Ar-condicionado Split", "Wi-Fi de Alta Velocidade", "TV Smart 43\"", "Banheiro Privativo", "Frigobar", "Varanda Privativa com Rede", "Sofá-Cama", "Enxoval Premium"],
    size: "30 m²",
    bedType: "1 Cama King + 1 Cama de Solteiro + 1 Cama Auxiliar",
  },
];

export const AMENITIES: Amenity[] = [
  {
    id: "piscina",
    title: "Piscina Cristalina",
    description: "Refresque-se em nossa piscina equipada com espreguiçadeiras, área infantil e cercada de jardins tropicais.",
    iconName: "Waves",
  },
  {
    id: "wifi",
    title: "Wi-Fi Gratuito",
    description: "Internet de alta velocidade com fibra óptica disponível em todas as áreas comuns e quartos.",
    iconName: "Wifi",
  },
  {
    id: "estacionamento",
    title: "Estacionamento Privativo",
    description: "Estacione seu veículo com total segurança em nosso pátio interno fechado e monitorado.",
    iconName: "Car",
  },
  {
    id: "quartos",
    title: "Quartos Climatizados",
    description: "Suítes equipadas com ar-condicionado de última geração, garantindo o clima perfeito após o sol de Salinas.",
    iconName: "ThermometerSnowflake",
  },
  {
    id: "familiar",
    title: "Ambiente Familiar",
    description: "Uma pousada acolhedora, tranquila e totalmente segura para desfrutar com quem você mais ama.",
    iconName: "Users",
  },
  {
    id: "recepcao",
    title: "Recepção e Dicas Locais",
    description: "Equipe disponível para fornecer o melhor atendimento e roteiros exclusivos sobre as marés de Salinas.",
    iconName: "Compass",
  },
  {
    id: "lazer",
    title: "Área de Lazer e Redário",
    description: "Espaço sob pergolados rústicos com redes de descanso para ler um livro ou bater um papo no fim de tarde.",
    iconName: "HeartHandshake",
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    src: "/src/assets/images/pousada_hero_1783540097070.jpg",
    category: "exterior",
    alt: "Vista aérea da Pousada Atol do Sal com piscina iluminada e arquitetura rústica ao entardecer",
  },
  {
    id: "g2",
    src: "/src/assets/images/pousada_room_standard_1783540121380.jpg",
    category: "rooms",
    alt: "Suíte Standard Casal com cama macia, decoração em madeira e ar-condicionado",
  },
  {
    id: "g3",
    src: "/src/assets/images/pousada_room_premium_1783540136601.jpg",
    category: "rooms",
    alt: "Suíte Tripla espaçosa com iluminação natural e enxoval branco premium",
  },
  {
    id: "g4",
    src: "/src/assets/images/pousada_pool_area_1783540150746.jpg",
    category: "pool",
    alt: "Piscina maravilhosa sob sol de Salinópolis, cercada por espreguiçadeiras e palmeiras",
  },
  {
    id: "g5",
    src: "/src/assets/images/pousada_reception_1783540162924.jpg",
    category: "reception",
    alt: "Recepção rústica e elegante com atendimento amigável e plantas tropicais",
  },
  {
    id: "g6",
    // Scenic beach of Atalaia/Sal Salinas PA
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    category: "exterior",
    alt: "Salinópolis - Praia de areias finas e oceano Atlântico para relaxar",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Ronaldo Silva",
    city: "Belém, PA",
    rating: 5,
    comment: "Pousada excelente! Os quartos são extremamente limpos, o ar-condicionado gela muito bem e a piscina é perfeita para o final de tarde após a Praia do Atalaia. Custo-benefício imbatível em Salinas. Com certeza voltaremos!",
    date: "Junho de 2026",
  },
  {
    id: "r2",
    author: "Mariana Medeiros",
    city: "Ananindeua, PA",
    rating: 5,
    comment: "Ambiente super familiar e tranquilo. A recepção foi nota 10, nos deram dicas valiosas sobre a maré do Atalaia para não corrermos riscos com o carro. O Wi-Fi funcionou perfeitamente na beira da piscina.",
    date: "Julho de 2026",
  },
  {
    id: "r3",
    author: "Carlos Eduardo Santos",
    city: "Manaus, AM",
    rating: 5,
    comment: "Ficamos na Suíte Master Família e atendeu muito bem o casal e duas crianças. A localização é excelente, de fácil acesso para a praia e para o centro da cidade. Estacionamento fechado nos deu muita tranquilidade.",
    date: "Maio de 2026",
  },
  {
    id: "r4",
    author: "Juliana Costa",
    city: "Castanhal, PA",
    rating: 4,
    comment: "Excelente pousada, muito limpa, aconchegante e silenciosa à noite. O café da manhã é saboroso e a piscina é ótima. O atendimento de toda a equipe é impecável. Recomendo muito!",
    date: "Julho de 2026",
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "Qual a distância da pousada para a Praia do Atalaia?",
    answer: "A Pousada Atol do Sal está estrategicamente localizada na rota de acesso rápido à Praia do Atalaia, a cerca de 5 a 7 minutos de carro da areia. Isso permite fácil mobilidade tanto para curtir as praias quanto para jantar no centro de Salinópolis."
  },
  {
    question: "O estacionamento está incluso no valor da diária?",
    answer: "Sim! Oferecemos estacionamento privativo interno e totalmente gratuito para nossos hóspedes, fechado e monitorado para total segurança do seu veículo."
  },
  {
    question: "Quais são os horários de Check-in e Check-out?",
    answer: "O nosso check-in se inicia a partir das 14:00h e o check-out deve ser realizado até as 12:00h do dia de saída. Caso precise de early check-in ou late check-out, por favor nos consulte previamente sobre tarifas e disponibilidade."
  },
  {
    question: "A pousada aceita crianças? Há tarifas diferenciadas?",
    answer: "Sim! Somos uma pousada com ambiente familiar. Crianças de até 5 anos hospedadas no mesmo quarto dos pais não pagam diária adicional (limite de 1 criança por quarto)."
  },
  {
    question: "Como funcionam as reservas e formas de pagamento?",
    answer: "Trabalhamos com reservas diretas seguras via WhatsApp ou através deste site. Para confirmar a reserva, solicitamos um sinal de 50% via PIX ou cartão de crédito, e o restante é pago diretamente no check-in."
  },
  {
    question: "Vocês possuem piscina e Wi-Fi?",
    answer: "Sim, possuímos uma excelente piscina cristalina perfeita para toda a família e Wi-Fi de alta velocidade em fibra óptica gratuito em 100% da pousada."
  }
];

export const SEO_METADATA = {
  title: "Pousada Atol do Sal | Hospedagem em Salinópolis, PA",
  description: "Reserve sua estadia na Pousada Atol do Sal em Salinópolis, Pará. Conforto, piscina cristalina, quartos com ar-condicionado e localização privilegiada próxima à Praia do Atalaia.",
  keywords: "Pousada Atol do Sal, pousada em Salinopolis, hotel Salinas PA, hospedagem Praia do Atalaia, pousada com piscina Salinas, pousada barata Salinopolis",
  ogType: "website",
  ogUrl: "https://www.pousadaatoldosal.com.br",
  ogImage: "/src/assets/images/pousada_hero_1783540097070.jpg",
};
