import type { LashService, ServiceGroup, FaqItem } from './types';
import brasileiro from '../assets/photos/brasileiro.webp';
import egipcio from '../assets/photos/egipcio.webp';
import luxo from '../assets/photos/luxo.webp';
import arabe from '../assets/photos/arabe.webp';
import fox from '../assets/photos/fox.webp';
import megaBrasileiro from '../assets/photos/mega-brasileiro.webp';
import megaFox from '../assets/photos/mega-fox.webp';
import megaArabe from '../assets/photos/mega-arabe.webp';
import aurora from '../assets/photos/aurora.webp';
import glamour from '../assets/photos/glamour.webp';
import wispy from '../assets/photos/wispy.webp';
import cisne from '../assets/photos/cisne.webp';
import delineado from '../assets/photos/efeito-delineado.webp';
import { WORST_CASE_GROUPS } from './worstCase';

export const SITE = {
  name: 'Sophia Ellen',
  role: 'Lash Designer',
  phone: '(81) 9427-7271',
  whatsappNumber: '558194277271',
  whatsappMessage: 'Olá! Gostaria de agendar um horário com a Sophia Ellen.',
  instagram: '@sophiaellenlash',
  instagramUrl: 'https://instagram.com/sophiaellenlash',
  address: 'Rua Travessa do pescador N301 — atendimento somente com marcação de horário',
  hours: [{ days: 'Atendimento', time: 'Somente com marcação de horário' }],
};

// Catálogo real extraído do material enviado (preços em R$)
export const SERVICES: LashService[] = [
  {
    id: 'volume-brasileiro',
    name: 'Volume Brasileiro',
    description:
      'Técnica clássica que proporciona cílios cheios e marcantes, respeitando a estrutura dos fios naturais para um resultado duradouro e harmonioso.',
    applicationPrice: 85,
    maintenancePrice: 65,
    durationLabel: '2h30 a 3h',
    image: brasileiro,
    focus: '50% 45%',
    group: 'volumes',
  },
  {
    id: 'volume-egipcio',
    name: 'Volume Egípcio',
    description:
      'Olhar marcante e delineado, inspirado na beleza egípcia. Cílios com efeito dramático e alongado, valorizando o contorno dos olhos.',
    applicationPrice: 85,
    maintenancePrice: 65,
    durationLabel: '2h30 a 3h',
    image: egipcio,
    group: 'volumes',
  },
  {
    id: 'volume-luxo',
    name: 'Volume Luxo',
    description:
      'A sofisticação em cada fio. Aplicação delicada e precisa com acabamento premium que entrega naturalidade e elegância ao mesmo tempo.',
    applicationPrice: 95,
    maintenancePrice: 75,
    durationLabel: '2h30 a 3h',
    image: luxo,
    group: 'volumes',
  },
  {
    id: 'volume-arabe',
    name: 'Volume Árabe',
    description:
      'Técnica de volume intenso com abertura no centro, criando um olhar profundo e sedutor. Perfeito para quem deseja um resultado dramático.',
    applicationPrice: 90,
    maintenancePrice: 70,
    durationLabel: '2h30 a 3h',
    image: arabe,
    group: 'volumes',
  },
  {
    id: 'volume-fox',
    name: 'Volume Fox',
    description:
      'Efeito olho de raposa com concentração de volume na ponta externa, criando um olhar elevado, sensual e moderno.',
    applicationPrice: 100,
    maintenancePrice: 80,
    durationLabel: '2h30 a 3h',
    featured: true,
    image: fox,
    group: 'volumes',
  },
  {
    id: 'volume-glamour',
    name: 'Volume Glamour',
    description:
      'Um olhar intenso e sofisticado, com curvatura marcante que valoriza os olhos e entrega definição e presença na medida certa.',
    applicationPrice: 95,
    maintenancePrice: 75,
    durationLabel: '2h a 3h30',
    image: glamour,
    group: 'volumes',
  },
  {
    id: 'volume-mega-brasileiro',
    name: 'Volume Mega Brasileiro',
    description:
      'O brasileiro levado ao máximo. Volume abundante e denso para um olhar impactante, com acabamento impecável fio a fio.',
    applicationPrice: 110,
    maintenancePrice: 85,
    durationLabel: '3h a 4h30',
    image: megaBrasileiro,
    group: 'mega',
  },
  {
    id: 'volume-mega-fox',
    name: 'Volume Mega Fox',
    description:
      'A versão mais intensa do fox. Volume máximo na ponta externa para um olhar arrasador, alongado e cheio de personalidade.',
    applicationPrice: 110,
    maintenancePrice: 90,
    durationLabel: '3h a 5h',
    image: megaFox,
    group: 'mega',
  },
  {
    id: 'volume-mega-arabe',
    name: 'Volume Mega Árabe',
    description:
      'Intensidade máxima com abertura central e volume extremo. O olhar mais profundo e dramático do catálogo, para quem quer ser notada.',
    applicationPrice: 110,
    maintenancePrice: 85,
    durationLabel: '3h30 a 5h',
    image: megaArabe,
    group: 'mega',
  },
];

// Volumes gringos — adicione aqui os novos serviços (ex: Volume Russo, Volume Fantasia...)
export const GRINGO_SERVICES: LashService[] = [
  {
    id: 'aurora',
    name: 'Volume Aurora',
    description:
      'Um efeito marcante e elegante, com curvatura acentuada que realça o olhar, trazendo intensidade, definição e poder sem perder a delicadeza.',
    applicationPrice: 100,
    maintenancePrice: 80,
    durationLabel: '2h a 3h',
    image: aurora,
    focus: '40% 60%',
    group: 'internacionais',
  },
  {
    id: 'volume-wispy',
    name: 'Volume Wispy',
    description:
      'Um olhar intenso e sofisticado, com curvatura marcante que realça os olhos e proporciona definição e presença na medida certa.',
    applicationPrice: 110,
    maintenancePrice: 85,
    durationLabel: '3h a 4h',
    image: wispy,
    group: 'internacionais',
  },
  {
    id: 'volume-cisne',
    name: 'Volume Cisne',
    description:
      'Um efeito delicado e sofisticado, com curvatura que alonga e destaca os cílios, criando um olhar mais expressivo e encantador.',
    applicationPrice: 110,
    maintenancePrice: 85,
    durationLabel: '3h a 4h',
    image: cisne,
    focus: '45% 50%',
    group: 'internacionais',
  },
  {
    id: 'volume-efeito-delineado',
    name: 'Volume Efeito Delineado',
    description:
      'Um efeito sofisticado e marcante, com fios mais definidos que criam a aparência de um delineado sutil, realçando o olhar com elegância e intensidade.',
    applicationPrice: 100,
    maintenancePrice: 80,
    durationLabel: '3h a 4h',
    image: delineado,
    focus: '50% 54%', 
    group: 'internacionais',
  },
];

const GROUP_META: Omit<ServiceGroup, 'services'>[] = [
  { id: 'volumes', title: 'Volumes' },
  { id: 'mega', title: 'Mega Volumes' },
  {
    id: 'internacionais',
    title: 'Volumes Internacionais',
    description: 'Volumes inspirados em tendências internacionais, para quem busca um olhar diferenciado.',
  },
];

const buildGroups = (all: LashService[]): ServiceGroup[] =>
  GROUP_META.map((meta) => ({ ...meta, services: all.filter((s) => s.group === meta.id) })).filter(
    (g) => g.services.length > 0,
  );

/**
 * Grupos exibidos no catálogo. Em desenvolvimento, `?data=worst` troca pelo
 * conjunto de dados de pior caso (nomes longos, grupo com um item, foto ausente).
 * Esse ramo é removido do build de produção.
 */
export const SERVICE_GROUPS: ServiceGroup[] =
  import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('data') === 'worst'
    ? WORST_CASE_GROUPS
    : buildGroups([...SERVICES, ...GRINGO_SERVICES]);

export const ALL_SERVICES: LashService[] = SERVICE_GROUPS.flatMap((g) => g.services);

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Quanto tempo dura a aplicação?',
    answer:
      'Depende da técnica escolhida: as aplicações clássicas levam entre 2h30 e 3h30, enquanto os volumes Mega podem levar até 4h30, garantindo um resultado impecável fio a fio.',
  },
  {
    id: 'f2',
    question: 'Com que frequência preciso fazer manutenção?',
    answer:
      'O ideal é realizar a manutenção entre 15 e 21 dias após a aplicação, para repor os fios que caíram naturalmente e manter o volume e o design original.',
  },
  {
    id: 'f3',
    question: 'Posso molhar os cílios depois da aplicação?',
    answer:
      'Não, recomendamos evitar contato com água nas primeiras 24 horas para a colagem fixar completamente. Depois desse período, os cílios podem ser molhados normalmente.',
  },
  {
    id: 'f4',
    question: 'Os fios danificam meus cílios naturais?',
    answer:
      'Não, quando aplicados corretamente e com o peso adequado para cada fio natural. Por isso a avaliação prévia é importante — a técnica é sempre adaptada à saúde dos seus cílios.',
  },
  {
    id: 'f5',
    question: 'Preciso de quanto sinal para confirmar meu horário?',
    answer:
      'É necessário o pagamento de 30% de entrada para confirmar o agendamento, com envio do comprovante. Isso garante e prioriza seu horário na agenda.',
  },
  {
    id: 'f6',
    question: 'Posso levar acompanhante?',
    answer:
      'Para manter o conforto e a qualidade do atendimento, não é permitida a presença de acompanhantes ou crianças durante o procedimento.',
  },
];

export const POLICIES = [
  'Remoção: R$ 45,00',
  'Agendamento: para confirmar seu horário, é necessário o pagamento de 30% de entrada',
  'O comprovante do sinal é obrigatório para garantir o horário',
  'Não é permitida a presença de acompanhantes ou crianças durante o atendimento',
  'Antes do procedimento, compareça sem rímel, maquiagem ou produtos nos cílios, para garantir o melhor resultado',
  'Não é realizada manutenção em cima do serviço de outra profissional',
  'Atendimento somente com marcação de horário',
];
