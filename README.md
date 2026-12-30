# Hey daar! 👋 Ik ben Kevin

## 🚀 Frontend Developer

Gepassioneerd over moderne web en mobielontwikkeling en het bouwen van gebruiksvriendelijke applicaties.

### 🛠️ Tech Stack
- Frontend: HTML, Javascript, Astro.js, React, Typescript
- Design/ Styling: CSS, SASS, Bootstrap, Figma, Taildind CSS, Styled-Components
- Tools: Git, Azure, React Testing Library, Jest,

### 📊 GitHub Stats
![Kevin's GitHub stats](https://github-readme-stats.vercel.app/api?username=kevintobben&show_icons=true&theme=radical)

### 📫 Contact
- LinkedIn: https://www.linkedin.com/in/kevintobben2001/


# Over de website

Astro met TypeScript en gewone CSS, gehost op Cloudflare Workers.

```
npm run dev      lokaal werken
npm run check    typecontrole
npm run build    bouwen naar dist/
```

## Zelf aanpassen

| Wat | Waar |
|---|---|
| Project toevoegen | een nieuw bestand in `src/content/projecten/`, beelden in `src/assets/projecten/`. De bestandsnaam wordt de route. |
| Boeken | `src/data/boeken.ts` |
| Kleding en verlanglijst | `src/data/kleding.ts`, tekeningen in `src/components/Tekening.astro` |
| Mailadres | `src/data/site.ts` |
| Doorverwijzingen | `public/_redirects` |

De zin bovenaan `/projecten` noemt het aantal projecten. Pas die mee aan in `src/pages/projecten/index.astro`.

## Stijl

`src/styles/facet.css` bevat de gebruikte delen van het design system (`prs-`), `src/styles/site.css` de kleurtokens en de eigen onderdelen (`kt-`). Komt er een nieuw Facet-onderdeel bij, kopieer dan ook de bijbehorende regels.

`package.json` zet `@astrojs/language-server` vast op 2.16.16, omdat `astro check` met 2.17.5 crasht. Haal die regel weg zodra een nieuwere versie het doet.
