
import { Product } from './types';

export const PRODUCTS: Product[] = [
  // --- APPLE NOVOS ---
  {
    id: 'apple-13-128-w',
    name: 'iPhone 13 128GB Branco LZ',
    brand: 'Apple',
    category: 'Apple',
    price: 2950,
    description: 'Aparelho novo lacrado. Performance excepcional e sistema de câmera dupla avançado.',
    images: ['https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', condition: 'Novo Lacrado' },
    inStock: true
  },
  {
    id: 'apple-15-128-bk',
    name: 'iPhone 15 128GB Preto HN',
    brand: 'Apple',
    category: 'Apple',
    price: 3900,
    description: 'Dynamic Island e câmera de 48MP.',
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', camera: '48MP' },
    inStock: true
  },
  {
    id: 'apple-15-128-bl',
    name: 'iPhone 15 128GB Azul HN',
    brand: 'Apple',
    category: 'Apple',
    price: 3900,
    description: 'Design inovador com vidro colorido por infusão.',
    images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', color: 'Azul' },
    inStock: true
  },
  {
    id: 'apple-16-128-bk',
    name: 'iPhone 16 128GB Preto HN',
    brand: 'Apple',
    category: 'Apple',
    price: 4490,
    description: 'Lançamento com chip A18 e botão de Controle de Câmera.',
    images: ['https://images.unsplash.com/photo-1726053355294-8740c570b6f9?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', processor: 'A18' },
    inStock: true
  },
  {
    id: 'apple-16-256-bk',
    name: 'iPhone 16 256GB Preto HN',
    brand: 'Apple',
    category: 'Apple',
    price: 5100,
    description: 'Maior armazenamento para suas fotos e vídeos em 4K.',
    images: ['https://images.unsplash.com/photo-1726053355294-8740c570b6f9?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '256GB', processor: 'A18' },
    inStock: true
  },
  {
    id: 'apple-16pm-256-bk',
    name: 'iPhone 16 Pro Max 256GB Preto LL',
    brand: 'Apple',
    category: 'Apple',
    price: 7790,
    description: 'O topo de linha absoluto em Titânio Preto.',
    images: ['https://images.unsplash.com/photo-1727210214300-47b2e38c7f99?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '256GB', screen: '6.9" ProMotion' },
    inStock: true
  },
  {
    id: 'apple-17p-256-or',
    name: 'iPhone 17 Pro 256GB Laranja LL',
    brand: 'Apple',
    category: 'Apple',
    price: 9100,
    description: 'Edição ultra premium e exclusiva.',
    images: ['https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '256GB', color: 'Laranja' },
    inStock: true
  },

  // --- APPLE WATCHES ---
  {
    id: 'watch-se-44-mn',
    name: 'WATCH SE GPS 2GER. (2024) 44MM MIDNIGHT',
    brand: 'Apple',
    category: 'Relógios',
    price: 2100, // Preço aproximado baseado no contexto
    description: 'O relógio inteligente essencial da Apple, agora mais rápido.',
    images: ['https://images.unsplash.com/photo-1544117518-30df578096a4?auto=format&fit=crop&q=80&w=800'],
    specs: { size: '44MM', color: 'Midnight' },
    inStock: true
  },
  {
    id: 'watch-se3-40-mn',
    name: 'WATCH SE 3 40MM MIDNIGHT S/M MEH94LW',
    brand: 'Apple',
    category: 'Relógios',
    price: 2100,
    description: 'Compacto, potente e pronto para sua rotina de saúde.',
    images: ['https://images.unsplash.com/photo-1434494878577-86c23bddca19?auto=format&fit=crop&q=80&w=800'],
    specs: { size: '40MM', model: 'SE 3' },
    inStock: true
  },
  {
    id: 'watch-s11-42-bk',
    name: 'WATCH S11 42MM BLACK AL BLACK SB S/M',
    brand: 'Apple',
    category: 'Relógios',
    price: 3200,
    description: 'A nova geração Series 11 com sensores avançados.',
    images: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800'],
    specs: { size: '42MM', series: 'Series 11' },
    inStock: true
  },

  // --- IPAD & MAC ---
  {
    id: 'ipad-11-128-bl',
    name: 'IPAD 11 (A16) 128GB AZUL',
    brand: 'Apple',
    category: 'Informática',
    price: 2450,
    description: 'Ideal para produtividade e criatividade em movimento.',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', chip: 'A16' },
    inStock: true
  },
  {
    id: 'imac-m3-gn',
    name: 'IMAC MQRP3LL/A M3 4.5K 8GB/512GB 24" GREEN',
    brand: 'Apple',
    category: 'Informática',
    price: 11990,
    description: 'O desktop Tudo-em-Um mais icônico, agora com chip M3.',
    images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800'],
    specs: { chip: 'M3', ram: '8GB', ssd: '512GB' },
    inStock: true
  },
  {
    id: 'macbook-air-m4-sky',
    name: 'MACBOOK AIR M4 13\'\' MC6T4LL/A 16/256 SKY',
    brand: 'Apple',
    category: 'Informática',
    price: 6100,
    description: 'Ultra fino, ultra leve e ultra potente com chip M4.',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800'],
    specs: { chip: 'M4', ram: '16GB', ssd: '256GB' },
    inStock: true
  },

  // --- ACESSÓRIOS APPLE ---
  {
    id: 'airpods-4',
    name: 'AIRPODS 4',
    brand: 'Apple',
    category: 'Acessórios',
    price: 1140,
    description: 'A nova era do som sem fio.',
    images: ['https://images.unsplash.com/photo-1588423770574-91021160dfbb?auto=format&fit=crop&q=80&w=800'],
    specs: { type: 'TWS' },
    inStock: true
  },
  {
    id: 'airpods-pro-3',
    name: 'APPLE AIRPODS PRO 3 WHITE MFHP4LL/A',
    brand: 'Apple',
    category: 'Acessórios',
    price: 1990,
    description: 'Cancelamento de ruído ativo e som imersivo.',
    images: ['https://images.unsplash.com/photo-1588156979435-379b9183200f?auto=format&fit=crop&q=80&w=800'],
    specs: { type: 'Noise Cancelling' },
    inStock: true
  },
  {
    id: 'airtag-ind',
    name: 'AIRTAG INDIVIDUAL',
    brand: 'Apple',
    category: 'Acessórios',
    price: 600,
    description: 'Nunca mais perca suas chaves ou mochila.',
    images: ['https://images.unsplash.com/photo-1620311211021-397268598910?auto=format&fit=crop&q=80&w=800'],
    specs: { type: 'Tracker' },
    inStock: true
  },

  // --- XIAOMI / REDMI ---
  {
    id: 'redmi-pad-2-256-gy',
    name: 'TABLET XIAOMI REDMI PAD 2 11\'\' 256/8 CINZA',
    brand: 'Xiaomi',
    category: 'Xiaomi',
    price: 990,
    description: 'O melhor custo-benefício em tablets Android.',
    images: ['https://images.unsplash.com/photo-1512499617640-c74ae3a49dd5?auto=format&fit=crop&q=80&w=800'],
    specs: { screen: '11"', storage: '256GB', ram: '8GB' },
    inStock: true
  },
  {
    id: 'redmi-a5-64-bk',
    name: 'REDMI A5 64/3 PRETO',
    brand: 'Redmi',
    category: 'Xiaomi',
    price: 520,
    description: 'Simples, eficiente e econômico.',
    images: ['https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '64GB', ram: '3GB' },
    inStock: true
  },
  {
    id: 'redmi-13x-256-bk',
    name: 'REDMI 13X 256/8 PRETO',
    brand: 'Redmi',
    category: 'Xiaomi',
    price: 820,
    description: 'Performance sólida com design moderno.',
    images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '256GB', ram: '8GB' },
    inStock: true
  },
  {
    id: 'redmi-note-14-pro-plus-bk',
    name: 'REDMI NOTE 14 PRO PLUS 5G 512/12 PRETO',
    brand: 'Redmi',
    category: 'Xiaomi',
    price: 2350,
    description: 'O rei da linha Note com carregamento ultra rápido.',
    images: ['https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '512GB', ram: '12GB', network: '5G' },
    inStock: true
  },

  // --- POCO ---
  {
    id: 'poco-x7-pro-512-bk',
    name: 'POCO X7 PRO 5G NFC 512/12 PRETO',
    brand: 'Poco',
    category: 'Poco',
    price: 2240,
    description: 'O monstro da performance gamer.',
    images: ['https://images.unsplash.com/photo-1601784551446-20c9e07cdbab?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '512GB', ram: '12GB', network: '5G' },
    inStock: true
  },
  {
    id: 'poco-f7-pro-512-bk',
    name: 'POCO F7 PRO 5G 512/12 PRETO',
    brand: 'Poco',
    category: 'Poco',
    price: 3210,
    description: 'Flagship Killer com acabamento premium.',
    images: ['https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '512GB', ram: '12GB' },
    inStock: true
  },

  // --- SAMSUNG / MOTOROLA ---
  {
    id: 'samsung-a36-5g-bk',
    name: 'SAMSUNG A36 5G 128/6 PRETO',
    brand: 'Samsung',
    category: 'Samsung',
    price: 1490,
    description: 'Conectividade 5G e tela vibrante.',
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', ram: '6GB', network: '5G' },
    inStock: true
  },
  {
    id: 'motorola-g05-256-vn',
    name: 'MOTOROLA G05 256/4 VERDE',
    brand: 'Motorola',
    category: 'Motorola',
    price: 890,
    description: 'Muito espaço de armazenamento por um preço incrível.',
    images: ['https://images.unsplash.com/photo-1556656793-062ff98782ee?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '256GB', color: 'Verde' },
    inStock: true
  },

  // --- SEMI NOVOS ---
  {
    id: 'used-12pm-128-gd',
    name: 'IPHONE 12 PRO MAX 128GB DOURADO',
    brand: 'Apple',
    category: 'Semi-Novos',
    price: 2490,
    description: 'Aparelho em excelente estado. Saúde da bateria 80%.',
    images: ['https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '128GB', health: '80%', condition: 'Semi-novo' },
    inStock: true,
    isUsed: true,
    health: '80%'
  },
  {
    id: 'used-16pm-256-dt',
    name: 'IPHONE 16 PRO MAX 256GB DESERT TITANIO',
    brand: 'Apple',
    category: 'Semi-Novos',
    price: 5990,
    description: 'Impecável, com caixa e todos os acessórios. Saúde 95%.',
    images: ['https://images.unsplash.com/photo-1727210214300-47b2e38c7f99?auto=format&fit=crop&q=80&w=800'],
    specs: { storage: '256GB', health: '95%', condition: 'C/ Caixa' },
    inStock: true,
    isUsed: true,
    health: '95%'
  },

  // --- JBL ---
  {
    id: 'jbl-boombox-4-bk',
    name: 'JBL BOMBOX 4 PRETO',
    brand: 'JBL',
    category: 'JBL',
    price: 2890,
    description: 'A caixa de som definitiva para suas festas.',
    images: ['https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=800'],
    specs: { battery: '24h', power: 'Alta Potência' },
    inStock: true
  },

  // --- PERFUMES ---
  {
    id: 'perfume-le-male-125',
    name: 'LE MALE JEAN PAUL GAUTIER EDP 125ML',
    brand: 'Jean Paul Gautier',
    category: 'Perfumes',
    price: 456,
    description: 'Fragrância clássica e sedutora.',
    images: ['https://images.unsplash.com/photo-1594035910387-fea47734261f?auto=format&fit=crop&q=80&w=800'],
    specs: { volume: '125ML', type: 'EDP' },
    inStock: true
  },

  // --- IWILL & ACESSÓRIOS ---
  {
    id: 'iwill-powerbank-10k',
    name: 'POWER BANK IWILL METALLIC 10.000 MAH',
    brand: 'IWILL',
    category: 'IWILL',
    price: 143.05,
    description: 'Nunca fique sem bateria com este power bank elegante.',
    images: ['https://images.unsplash.com/photo-1609091839697-ebc48710baab?auto=format&fit=crop&q=80&w=800'],
    specs: { capacity: '10.000mAh' },
    inStock: true
  }
];
