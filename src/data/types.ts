export type ServiceGroupId = 'volumes' | 'mega' | 'internacionais';

export interface LashService {
  id: string;
  name: string;
  description: string;
  applicationPrice: number;
  maintenancePrice: number;
  durationLabel: string;
  featured?: boolean;
  image: string;
  /** Ponto de foco da foto no recorte quadrado (CSS object-position). Padrão: centro. */
  focus?: string;
  group: ServiceGroupId;
}

export interface ServiceGroup {
  id: ServiceGroupId;
  title: string;
  description?: string;
  services: LashService[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
