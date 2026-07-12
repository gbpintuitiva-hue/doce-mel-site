// Cores do tema
export const theme = {
  colors: {
    gold: '#F6B800',
    honey: '#FFC107',
    white: '#FFFFFF',
    black: '#111111',
    beige: '#FFF7E8',
    darkGold: '#D4A600',
    lightBeige: '#FFFBF0',
  },
}

// Catálogo de Produtos
export const products = [
  {
    id: 1,
    name: 'Bolo de Chocolate',
    category: 'BOLOS',
    price: 75,
    image: '/images/bolo-chocolate.jpg',
    description: 'Bolo premium de chocolate 70% com cobertura cremosa',
    highlight: true,
  },
  {
    id: 2,
    name: 'Bolo de Cenoura',
    category: 'BOLOS',
    price: 65,
    image: '/images/bolo-cenoura.jpg',
    description: 'Clássico bolo de cenoura com cobertura de chocolate',
    highlight: false,
  },
  {
    id: 3,
    name: 'Bolo Red Velvet',
    category: 'BOLOS',
    price: 85,
    image: '/images/bolo-red-velvet.jpg',
    description: 'Bolo elegante red velvet com cream cheese',
    highlight: true,
  },
  {
    id: 4,
    name: 'Torta de Morango',
    category: 'TORTAS',
    price: 55,
    image: '/images/torta-morango.jpg',
    description: 'Torta fresca com morangos frescos e calda de caramelo',
    highlight: true,
  },
  {
    id: 5,
    name: 'Torta de Chocolate',
    category: 'TORTAS',
    price: 50,
    image: '/images/torta-chocolate.jpg',
    description: 'Torta de chocolate com ganache cremoso',
    highlight: false,
  },
  {
    id: 6,
    name: 'Croissant de Amêndoa',
    category: 'CROISSANTS',
    price: 8.50,
    image: '/images/croissant-amendoa.jpg',
    description: 'Croissant folhado com amêndoas frescas',
    highlight: false,
  },
  {
    id: 7,
    name: 'Croissant de Chocolate',
    category: 'CROISSANTS',
    price: 7.50,
    image: '/images/croissant-chocolate.jpg',
    description: 'Croissant clássico com chocolate belga',
    highlight: true,
  },
  {
    id: 8,
    name: 'Pão Francês',
    category: 'PÃES',
    price: 1.50,
    image: '/images/pao-frances.jpg',
    description: 'Pão francês crocante saído do forno',
    highlight: false,
  },
  {
    id: 9,
    name: 'Pão de Alho',
    category: 'PÃES',
    price: 4.50,
    image: '/images/pao-alho.jpg',
    description: 'Pão artesanal com manteiga de alho',
    highlight: false,
  },
  {
    id: 10,
    name: 'Brigadeiro Premium',
    category: 'DOCES',
    price: 2.50,
    image: '/images/brigadeiro.jpg',
    description: 'Brigadeiro gourmet com chocolate belga',
    highlight: false,
  },
  {
    id: 11,
    name: 'Brownie de Chocolate',
    category: 'DOCES',
    price: 6,
    image: '/images/brownie.jpg',
    description: 'Brownie úmido e cremoso',
    highlight: true,
  },
  {
    id: 12,
    name: 'Salgadinho Sortido',
    category: 'SALGADOS',
    price: 95,
    image: '/images/salgados.jpg',
    description: 'Sortido com 50 unidades de salgadinhos variados',
    highlight: false,
  },
]

// Categorias
export const categories = [
  { name: 'BOLOS', icon: '🎂' },
  { name: 'TORTAS', icon: '🥧' },
  { name: 'CROISSANTS', icon: '🥐' },
  { name: 'PÃES', icon: '🍞' },
  { name: 'DOCES', icon: '🍫' },
  { name: 'SALGADOS', icon: '🥯' },
]

// Destaques
export const highlights = [
  {
    id: 1,
    title: 'Pão Artesanal Premium',
    description: 'Produzido diariamente com receita tradicional',
    image: '/images/destaque-pao.jpg',
    cta: 'Ver Mais',
  },
  {
    id: 2,
    title: 'Bolos Personalizados',
    description: 'Para seus momentos especiais',
    image: '/images/destaque-bolo.jpg',
    cta: 'Encomendar',
  },
  {
    id: 3,
    title: 'Doces Gourmet',
    description: 'Ingredientes nobres importados',
    image: '/images/destaque-doces.jpg',
    cta: 'Conhecer',
  },
]

// Depoimentos
export const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    text: 'Melhor padaria da região! Os pães e bolos são incríveis. Recomendo muito!',
    rating: 5,
    image: '/images/cliente-1.jpg',
  },
  {
    id: 2,
    name: 'João Santos',
    text: 'Qualidade premium, preço justo e atendimento excepcional. Voltarei sempre!',
    rating: 5,
    image: '/images/cliente-2.jpg',
  },
  {
    id: 3,
    name: 'Ana Costa',
    text: 'Encomendei um bolo para meu casamento e foi perfeito. Muito obrigada!',
    rating: 5,
    image: '/images/cliente-3.jpg',
  },
]

// Informações de Contato
export const contactInfo = {
  phone: '+55 (11) 99999-9999',
  whatsapp: '+55 (11) 99999-9999',
  email: 'contato@docemel.com.br',
  address: 'Rua das Flores, 123 - São Paulo, SP',
  hours: {
    weekday: '06:00 - 20:00',
    weekend: '08:00 - 18:00',
  },
  instagram: 'https://instagram.com/docemelpadaria',
  facebook: 'https://facebook.com/docemelpadaria',
  maps: 'https://maps.google.com/?q=Doce+Mel+Padaria',
}

// Promoções
export const promotions = [
  {
    id: 1,
    title: '50% OFF',
    description: 'Em todos os salgados na compra acima de R$ 100',
    code: 'SALGADO50',
    expires: '2026-07-31',
  },
  {
    id: 2,
    title: 'Brinde Especial',
    description: 'Croissant grátis na compra de 2 bolos',
    code: 'BOLO2FREE',
    expires: '2026-07-31',
  },
]

// Menu do Footer
export const footerLinks = {
  links: [
    {
      title: 'Menu',
      items: ['Início', 'Produtos', 'Sobre', 'Contato'],
    },
    {
      title: 'Informações',
      items: ['Privacidade', 'Termos', 'FAQ', 'Blog'],
    },
    {
      title: 'Contato',
      items: ['WhatsApp', 'Email', 'Telefone', 'Localização'],
    },
  ],
}
