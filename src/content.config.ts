import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projecten = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projecten' }),
  schema: ({ image }) => {
    const feit = z.object({ label: z.string(), waarde: z.string() });
    return z.object({
      titel: z.string(),
      soort: z.enum(['website', 'webapp']),
      volgorde: z.number(),
      /** Eén zin, voor de kast op Home en de link naar het volgende project. */
      kort: z.string(),
      /** Tekst op de projectkaart. */
      samenvatting: z.string(),
      /** Eerste alinea van de projectpagina. */
      intro: z.string(),
      /** Labels op de projectkaart. */
      labels: z.array(z.string()),
      technieken: z.array(z.string()),
      rol: feit,
      extra: feit,
      status: z.string().optional(),
      link: z.url().optional(),
      /** website: browserscherm, app: telefoons, plugin: scherm op groen vlak. */
      weergave: z.enum(['website', 'app', 'plugin']),
      beelden: z.array(z.object({ bron: image(), alt: z.string(), kaartAlt: z.string().optional() })).min(1),
      deelbeeld: image().optional(),
      blokken: z.array(z.object({ kop: z.string(), alineas: z.array(z.string()) })),
    });
  },
});

export const collections = { projecten };
