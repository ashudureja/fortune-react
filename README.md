# Fortune Cafe & Grill website (React + JavaScript + Tailwind CSS)

Needs [Node.js](https://nodejs.org) 22 or newer.

```
npm install     # once, the first time
npm run dev     # work on the site at http://localhost:5173
npm run build   # makes the finished site in the "dist" folder
npm run preview # look at the finished site before uploading it
```

## What to change where

| To change | Open |
|---|---|
| Dishes, prices, V / GF marks | `src/data/menu.js` |
| Fortune Special combos | `src/data/specials.js` |
| Phone, address, opening hours | `src/data/business.js` |
| Which photo goes with which dish | `src/data/photos.js` |
| Colours, fonts, animation speeds | the `@theme` block in `src/index.css` |
| Page content | `src/pages/` (Home, Menu, About, Visit) |
| Shared parts (menu bar, footer, buttons, photos, steam) | `src/components/` |

Photos are in `public/img`. Each one needs a `.webp` and a `.jpg` with the same name.

V means vegetarian **and** egg-free. Check with the cafe before adding a V or GF mark.

The line "Open 7 days from 7:30am" is written in
`Home.jsx` and `About.jsx`, so update it there too if the hours change.

## Putting it online

Upload the **contents of `dist`** after `npm run build`, or connect the project to Netlify or
Vercel (build command `npm run build`, output folder `dist`). The rules that make addresses such
as `/menu` work are already included for Netlify, Vercel and Apache hosting. The site must sit at
the top of its own web address, not in a subfolder.

Most menu photos are AI-made illustrations; the combo photos come from the shop banner. Replace
them with real photos from the cafe when you have them.
