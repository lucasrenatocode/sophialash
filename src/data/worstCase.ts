import type { ServiceGroup } from './types';

/**
 * Dados de pior caso para testar o catálogo (somente desenvolvimento, `?data=worst`).
 * Valores plausíveis: nomes longos de técnicas, descrição extensa, grupo com um item,
 * preço de três dígitos, duração longa e foto que não carrega.
 */
const BROKEN_IMAGE = '/imagem-inexistente.webp';

export const WORST_CASE_GROUPS: ServiceGroup[] = [
  {
    id: 'volumes',
    title: 'Volumes',
    services: [
      {
        id: 'w1',
        name: 'Volume Híbrido Wispy Efeito Delineado Premium com Acabamento Fio a Fio',
        description:
          'Técnica de volume com mapeamento personalizado, curvatura marcante e fios de comprimentos alternados para um resultado leve na raiz e intenso nas pontas, pensado para quem quer um olhar definido sem abrir mão da naturalidade no dia a dia. Inclui avaliação prévia dos cílios naturais e ajuste do peso dos fios.',
        applicationPrice: 1250,
        maintenancePrice: 980,
        durationLabel: '3h30 a 5h30',
        featured: true,
        image: BROKEN_IMAGE,
        group: 'volumes',
      },
      {
        id: 'w2',
        name: 'Luxo',
        description: 'Curto.',
        applicationPrice: 5,
        maintenancePrice: 5,
        durationLabel: '1h',
        image: BROKEN_IMAGE,
        group: 'volumes',
      },
    ],
  },
  {
    id: 'internacionais',
    title: 'Volumes Internacionais',
    description: 'Volumes inspirados em tendências internacionais, para quem busca um olhar diferenciado.',
    services: [
      {
        id: 'w3',
        name: 'Volume Aurora',
        description: 'Um único item no grupo.',
        applicationPrice: 100,
        maintenancePrice: 80,
        durationLabel: '2h a 3h',
        image: BROKEN_IMAGE,
        group: 'internacionais',
      },
    ],
  },
];
