export const statussen = ['Nu bezig', 'Nog te lezen', 'Gelezen'] as const;

export interface Boek {
  titel: string;
  auteur: string;
  status: (typeof statussen)[number];
  /** Uiterlijk van de rug op de plank. Alleen boeken die nu bezig of nog te lezen zijn staan daar. */
  rug?: { kleur?: string; letter?: string; breed?: number; hoog?: number; scheef?: boolean };
}

export const boeken: Boek[] = [
  { titel: 'Atomic Habits', auteur: 'James Clear', status: 'Nu bezig', rug: { kleur: '#f1c0b9', letter: '#0b1f14', breed: 74, hoog: 330 } },
  { titel: 'Thrawn, deel 1', auteur: 'Timothy Zahn', status: 'Nu bezig', rug: { kleur: '#2b6f9c' } },
  { titel: 'The Subtle Art of Not Giving a F*ck', auteur: 'Mark Manson', status: 'Nog te lezen', rug: { kleur: '#155e14', letter: '#d2ffaa', breed: 92, hoog: 350 } },
  { titel: 'Thrawn, deel 2', auteur: 'Timothy Zahn', status: 'Nog te lezen', rug: { kleur: '#1f5c8c' } },
  { titel: 'Thrawn, deel 3', auteur: 'Timothy Zahn', status: 'Nog te lezen', rug: { kleur: '#2b6f9c', scheef: true } },
];
