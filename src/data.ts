import {
  FolkloreCharacter,
  ContentCardItem,
  BenefitItem,
  BonusItem,
  TestimonialItem,
  FaqItem,
} from './types';

import realSampleImg from './assets/images/amostra_gratis_1.jpg';
import panelFullImg from './assets/images/panel_folclore_full.jpg';
import characterPanelsImg from './assets/images/paineis_personagens_real.jpg';
import alfabetoImg from './assets/images/alfabeto_decorado.jpg';
import pdfExplicativoImg from './assets/images/pdf_explicativo_personagens.jpg';
import mascarasBonusImg from './assets/images/mascaras_infantis.jpg';
import palitocheBonusImg from './assets/images/palitoches_new.jpg';
import heroImg from './assets/images/formato_pronto_pdf.jpg';
import panelsImg from './assets/images/real_sample_kit.jpg';
import bonusImg from './assets/images/bonus_masks_gloves_mockup_1786109253036.jpg';

export const REAL_SAMPLE_IMAGE = realSampleImg;
export const PANEL_FULL_IMAGE = panelFullImg;
export const CHARACTER_PANELS_IMAGE = characterPanelsImg;
export const ALFABETO_IMAGE = alfabetoImg;
export const PDF_EXPLICATIVO_IMAGE = pdfExplicativoImg;
export const MASCARAS_BONUS_IMAGE = mascarasBonusImg;
export const PALITOCHE_BONUS_IMAGE = palitocheBonusImg;
export const HERO_IMAGE = heroImg;
export const PANELS_IMAGE = panelsImg;
export const BONUS_IMAGE = bonusImg;

export const CHARACTERS: FolkloreCharacter[] = [
  {
    id: 'saci',
    name: 'Saci-Pererê',
    tagline: 'O brincalhão da floresta',
    color: 'text-red-700',
    borderColor: 'border-red-200',
    bgColor: 'bg-red-50',
    badgeBg: 'bg-red-600',
    icon: '🧢',
    description: 'Com seu gorro vermelho e cachimbo, o Saci adora pregar peças divertidas e proteger as matas.',
    element: 'Ar / Redemoinhos',
  },
  {
    id: 'iara',
    name: 'Iara',
    tagline: 'A Mãe das Águas',
    color: 'text-teal-700',
    borderColor: 'border-teal-200',
    bgColor: 'bg-teal-50',
    badgeBg: 'bg-teal-600',
    icon: '🧜‍♀️',
    description: 'A sereia dos rios amazônicos que canta melodias encantadoras para proteger a fauna aquática.',
    element: 'Águas dos Rios',
  },
  {
    id: 'cuca',
    name: 'Cuca',
    tagline: 'A bruxa jacaré',
    color: 'text-emerald-700',
    borderColor: 'border-emerald-200',
    bgColor: 'bg-emerald-50',
    badgeBg: 'bg-emerald-600',
    icon: '🐊',
    description: 'Figura mágica com cabeça de jacaré que prepara poções misteriosas e estimula a imaginação.',
    element: 'Feitiços e Lendas',
  },
  {
    id: 'curupira',
    name: 'Curupira',
    tagline: 'O protetor com pés ao contrário',
    color: 'text-amber-800',
    borderColor: 'border-amber-200',
    bgColor: 'bg-amber-50',
    badgeBg: 'bg-amber-600',
    icon: '👣',
    description: 'Defensor ferrenho da natureza com cabelos de fogo e pés voltados para trás para despistar caçadores.',
    element: 'Florestas e Animaizinhos',
  },
  {
    id: 'boitata',
    name: 'Boitatá',
    tagline: 'A cobra de fogo brilhante',
    color: 'text-orange-700',
    borderColor: 'border-orange-200',
    bgColor: 'bg-orange-50',
    badgeBg: 'bg-orange-600',
    icon: '🐍',
    description: 'Uma grande serpente de fogo que ilumina as noites protegendo a mata contra queimadas.',
    element: 'Fogo Protetor',
  },
  {
    id: 'boto',
    name: 'Boto Cor-de-Rosa',
    tagline: 'O encantador do rio',
    color: 'text-pink-700',
    borderColor: 'border-pink-200',
    bgColor: 'bg-pink-50',
    badgeBg: 'bg-pink-600',
    icon: '🐬',
    description: 'O charmoso mamífero das águas que se transforma em homem com chapéu nas festas comunitárias.',
    element: 'Rios e Festividades',
  },
];

export const PRESENTATION_CARDS = [
  {
    id: 'ludico',
    icon: '🎨',
    title: 'Lúdico',
    description: 'Materiais ilustrados com cores vivas e traços amigáveis que despertam a atenção imediata das crianças.',
    color: 'emerald',
  },
  {
    id: 'educativo',
    icon: '📚',
    title: 'Educativo',
    description: 'Conteúdos pedagógicos estruturados para apresentar a cultura e a tradição oral do folclore brasileiro com respeito e riqueza.',
    color: 'amber',
  },
  {
    id: 'pratico',
    icon: '🖨️',
    title: 'Prático',
    description: 'Arquivos digitais em PDF de alta resolução, organizados por pastas, prontos para você baixar, imprimir e aplicar.',
    color: 'sky',
  },
  {
    id: 'economize',
    icon: '⏰',
    title: 'Economize tempo',
    description: 'Tenha sequências didáticas e visuais prontas para a Semana do Folclore sem precisar passar horas pesquisando e editando.',
    color: 'rose',
  },
];

export const CONTENT_CARDS: ContentCardItem[] = [
  {
    id: 'alfabeto',
    badge: '🔤 AMBIENTAÇÃO & DECORAÇÃO',
    title: 'Alfabeto com Letras Decoradas',
    description: 'Letras ilustradas de A a Z integradas aos elementos e personagens do folclore brasileiro. Ideal para ornamentar o painel da sala ou criar varais alfabéticos pedagógicos.',
    image: ALFABETO_IMAGE,
    iconName: 'Type',
    highlightColor: 'bg-emerald-500',
  },
  {
    id: 'painel-completo',
    badge: '📖 PAINEL MURAL COLETIVO (105 cm x 118,8 cm)',
    title: '+1 Painel Completo do Folclore Brasileiro',
    description: 'Uma composição temática pronta em tamanho ampliado (105 cm x 118,8 cm) para montagem na parede da sala de aula, mural escolar ou palco de apresentações culturais.',
    image: PANEL_FULL_IMAGE,
    iconName: 'Layout',
    highlightColor: 'bg-amber-500',
  },
  {
    id: 'pdf-explicativo',
    badge: '📚 MATERIAL DE APOIO AO PROFESSOR',
    title: '+8 PDF Explicativo dos Personagens',
    description: 'Guias ricamente ilustrados com a história, origem cultural, curiosidades e roteiro simples de mediação de leitura sobre cada lenda para o educador.',
    image: PDF_EXPLICATIVO_IMAGE,
    iconName: 'BookOpen',
    highlightColor: 'bg-sky-500',
  },
  {
    id: 'paineis-personagens',
    badge: '👧 PAINÉIS INDIVIDUAIS',
    title: '+5 Painéis dos Personagens',
    description: 'Cartazes ilustrados individuais dos principais protagonistas da nossa cultura popular:',
    items: ['Iara', 'Cuca', 'Curupira', 'Saci', 'Boitatá', 'Boto Cor-de-Rosa'],
    image: CHARACTER_PANELS_IMAGE,
    iconName: 'Users',
    highlightColor: 'bg-rose-500',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'curiosidade',
    icon: '❤️',
    title: 'Desperta a curiosidade das crianças',
    description: 'Aproxima os pequenos do universo imaginário nacional através de estímulos visuais afetuosos e encantadores.',
    color: 'bg-red-50 text-red-700 border-red-100',
  },
  {
    id: 'imaginacao',
    icon: '🎭',
    title: 'Incentiva a imaginação e a criatividade',
    description: 'Possibilita recontar histórias, dramatizações em grupo e criações artísticas próprias na educação infantil.',
    color: 'bg-purple-50 text-purple-700 border-purple-100',
  },
  {
    id: 'contacao',
    icon: '📚',
    title: 'Auxilia na contação de histórias',
    description: 'Fornece recursos visuais concretos para manter os alunos atentos e engajados durante as rodas de leitura.',
    color: 'bg-blue-50 text-blue-700 border-blue-100',
  },
  {
    id: 'valorizacao',
    icon: '🇧🇷',
    title: 'Valoriza a cultura e o folclore brasileiro',
    description: 'Fortalece a identidade cultural e a ancestralidade popular brasileira desde os primeiros anos da rotina escolar.',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  },
  {
    id: 'diversao',
    icon: '🎨',
    title: 'Torna as atividades mais divertidas',
    description: 'Transforma tarefas rotineiras em momentos de descoberta com máscaras, dedoches e painéis coloridos.',
    color: 'bg-amber-50 text-amber-800 border-amber-100',
  },
  {
    id: 'planejamento',
    icon: '⏰',
    title: 'Facilita o planejamento das aulas',
    description: 'Elimina a correria do professor fornecendo materiais já validados, alinhados com boas práticas pedagógicas.',
    color: 'bg-teal-50 text-teal-700 border-teal-100',
  },
];

export const BONUSES: BonusItem[] = [
  {
    id: 'bonus-mascaras',
    number: 1,
    title: 'BÔNUS 1 — 🎭 +5 Máscaras Infantis do Folclore',
    subtitle: 'Atividades Lúdicas & Personificação',
    description: 'Modelos práticos para recortar, colorir e usar em dramatizações com os alunos. Inclui máscaras do Saci, Cuca, Curupira, Iara e Boitatá.',
    image: MASCARAS_BONUS_IMAGE,
    badgeText: 'GRÁTIS HOJE',
    value: 'Valor normal: R$ 27,00',
  },
  {
    id: 'bonus-luvas',
    number: 2,
    title: 'BÔNUS 2 — 🧤 Luvas de Contação de Histórias',
    subtitle: 'Recurso Sensorial & Interativo',
    description: 'Molde e elementos impressos para colar na luva pedagógica e encenar as lendas brasileiras com dinamismo na roda de conversa.',
    image: BONUS_IMAGE,
    badgeText: 'GRÁTIS HOJE',
    value: 'Valor normal: R$ 24,00',
  },
  {
    id: 'bonus-palitoches',
    number: 3,
    title: 'BÔNUS 3 — 🪵 Palitoches do Folclore Brasileiro',
    subtitle: 'Teatrinho de Varetas e Jogos',
    description: 'Personagens em formato de fantoches de palito prontos para montagem rápida. Perfeito para pequenas apresentações e brincadeiras direcionadas.',
    image: PALITOCHE_BONUS_IMAGE,
    badgeText: 'GRÁTIS HOJE',
    value: 'Valor normal: R$ 19,00',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Prof.ª Fernanda Lima',
    role: 'Educadora da Educação Infantil (G3 e G4)',
    city: 'São Paulo - SP',
    rating: 5,
    comment: 'O material facilitou demais a minha preparação para a Semana do Folclore! As crianças ficaram fascinadas com o painel e os palitoches. Material de altíssima qualidade visual!',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    verified: true,
  },
  {
    id: '2',
    name: 'Prof.ª Mariane Castro',
    role: 'Pedagoga e Professora do 1º Ano',
    city: 'Curitiba - PR',
    rating: 5,
    comment: 'Adorei a delicadeza das ilustrações. Não é aquele folclore assustador, é super fofo e didático. Imprimi tudo em papel offset e ficou perfeito na sala de aula!',
    avatar: 'https://images.unsplash.com/photo-1580894732413-a70d22c9a171?w=150&auto=format&fit=crop&q=80',
    verified: true,
  },
  {
    id: '3',
    name: 'Prof.ª Camila Silveira',
    role: 'Coordenadora Pedagógica',
    city: 'Belo Horizonte - MG',
    rating: 5,
    comment: 'Recomendei o kit para toda a equipe do berçário e pré-escola da nossa unidade. Os PDFs explicativos ajudam muito as estagiárias na mediação da leitura das lendas.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    verified: true,
  },
  {
    id: '4',
    name: 'Prof.ª Juliana Albuquerque',
    role: 'Professora da Educação Infantil',
    city: 'Recife - PE',
    rating: 5,
    comment: 'A luva de contação e as máscaras foram o maior sucesso com meus alunos! Economizei muitas horas de pesquisa e os pais elogiaram muito o mural do folclore.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    verified: true,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'O material é físico?',
    answer: 'Não. É um produto 100% digital em formato PDF de alta qualidade. Você receberá o link de download imediatamente após a compra para salvar no seu celular ou computador e imprimir quantas vezes desejar.',
  },
  {
    id: 'faq-2',
    question: 'Como vou receber o material?',
    answer: 'Assim que o pagamento for confirmado (no Pix o envio é instantâneo), você receberá um e-mail com as instruções e o link exclusivo para acessar e baixar todos os arquivos da sua área de membros.',
  },
  {
    id: 'faq-3',
    question: 'Posso imprimir os materiais em impressora comum?',
    answer: 'Sim! Os arquivos foram formatados em tamanho padrão A4, prontos para impressão em impressoras caseiras ou em gráficas rápidas de sua preferência.',
  },
  {
    id: 'faq-4',
    question: 'Para qual faixa etária o material é indicado?',
    answer: 'O kit é ideal para a Educação Infantil (de 2 a 5 anos) e Anos Iniciais do Ensino Fundamental (1º e 2º ano), podendo ser facilmente adaptado pelo educador.',
  },
  {
    id: 'faq-5',
    question: 'Preciso ter experiência para utilizar o material?',
    answer: 'Não! Os materiais acompanham roteiros orientativos simples e são totalmente estruturados para facilitar o dia a dia do professor ou responsável.',
  },
  {
    id: 'faq-6',
    question: 'Posso compartilhar os arquivos com outras pessoas?',
    answer: 'Não. O arquivo é de uso pessoal e intransferível do comprador. É proibida a comercialização, redistribuição ou compartilhamento em grupos de redes sociais sem autorização.',
  },
  {
    id: 'faq-7',
    question: 'Quais as formas de pagamento aceitas?',
    answer: 'Aceitamos Pix (com liberação imediata), Cartão de Crédito (em até 4x) e Boleto Bancário. Todas as transações são processadas com criptografia de alta segurança.',
  },
];

export const OFFER_DETAILS = {
  regularPrice: 'R$ 97,00',
  currentPrice: 'R$ 9,99',
  installments: 'à vista ou Pix',
  discountPercentage: '90% OFF',
  checkoutUrl: 'https://pay.wiapy.com/KwsJUhJtbG-P',
  guaranteeDays: 7,
  includes: [
    'Alfabeto decorado completo (A a Z)',
    'Painéis ilustrados dos personagens',
    '+1 Painel mural completo do Folclore',
    '+8 PDF Explicativo das Lendas',
    '🎁 Bônus 1: +5 Máscaras Infantis',
    '🎁 Bônus 2: Luvas de Contação de Histórias',
    '🎁 Bônus 3: Palitoches para Teatrinho',
    'Acesso vitalício e atualizações gratuitas',
  ],
};
