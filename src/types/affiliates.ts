export type AffiliateCategory = 'ahorro' | 'tarjetas' | 'hipoteca' | 'credito';

export interface AffiliateOffer {
  id: string;
  name: string;
  category: AffiliateCategory;
  headline: string;
  numericRate: number;
  badge: string;
  bullets: [string, string, string] | string[];
  baseUrl: string;
  active: boolean;
  priority: number;
}
