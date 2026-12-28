export interface QuoteItem {
  id: string;
  kind: 'sales' | 'service' | 'trade-in';
  title: string;
  subtitle: string;
  /** Undefined for services (no prices shown for service items) */
  estimatedPrice?: number;
  priceLabel?: string;
}
