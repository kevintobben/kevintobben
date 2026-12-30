export const soorten = ['Jassen', 'Broeken', 'Schoenen', 'Accessoires'] as const;
export type Soort = (typeof soorten)[number];

export interface Kledingstuk {
  naam: string;
  merk?: string;
  soort: Soort;
  /** Tekening in src/components/Tekening.astro. */
  tekening: 'pufferjas' | 'broek-groen' | 'broek-zwart' | 'sneaker' | 'pet' | 'tas';
}

export const kleding: Kledingstuk[] = [
  { naam: 'Pufferjas', merk: 'Olaf', soort: 'Jassen', tekening: 'pufferjas' },
  { naam: 'Acid wash broek, groen', soort: 'Broeken', tekening: 'broek-groen' },
  { naam: 'Acid wash broek, zwart', soort: 'Broeken', tekening: 'broek-zwart' },
  { naam: 'Samba OG, wit', merk: 'Adidas', soort: 'Schoenen', tekening: 'sneaker' },
  { naam: 'Pet', merk: 'Stüssy', soort: 'Accessoires', tekening: 'pet' },
  { naam: 'Base Camp Duffel M', merk: 'The North Face', soort: 'Accessoires', tekening: 'tas' },
];

export const verlanglijst: { naam: string; toelichting: string; soort: Soort }[] = [
  { naam: 'Jackson Glacier', toelichting: 'Patagonia. De opvolger van de pufferjas.', soort: 'Jassen' },
];
