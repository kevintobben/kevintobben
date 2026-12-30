import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projecten'>;

export const alleProjecten = async () =>
  (await getCollection('projecten')).sort((a, b) => a.data.volgorde - b.data.volgorde);

export const soortNaam = { website: 'Website', webapp: 'Webapp' } as const;
export const soortPagina = {
  website: { href: '/projecten/websites', naam: 'Alle websites' },
  webapp: { href: '/projecten/webapps', naam: 'Alle webapps' },
} as const;
