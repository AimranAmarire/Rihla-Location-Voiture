# rihlaLocationVoiture (React + Tailwind CSS)

Car rental website for Morocco, in English, French and Arabic (right-to-left).
Built with React 19, React Router, Vite and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev       # local dev server, usually http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Pages

| URL | Page |
|---|---|
| `/` | Home: hero, fleet preview, customer conversations, FAQ |
| `/cars` | All cars with Filter and Sort (kept in the URL, e.g. `/cars?type=SUV&sort=asc`) |
| `/cars/:slug` | One car: photo gallery, booking panel (dates → WhatsApp message), details, similar cars |

## Where to change things

| What | File |
|---|---|
| Cars, prices, deposits, photos | `src/data/fleet.js` |
| All text (EN / FR / AR) | `src/data/i18n.js` |
| Customer conversations | `src/data/chats.js` |
| WhatsApp number | `src/lib/cars.js` (`WA_NUMBER`) |
| Colours, fonts, breakpoints, animations | `src/index.css` (`@theme`) |
| Car photos | `public/images/cars/` |

Extra photos for a car's gallery: add `photos: ['/images/cars/name-2.jpg', …]` to that car in `fleet.js`.

## Notes

- Styling is Tailwind utilities. Brand colours are theme tokens (`bg-ink`, `text-body`, `border-line`, `bg-whatsapp`…);
  layout uses logical classes (`ps-`, `start-`, `end-`) and `rtl:` so Arabic mirrors correctly.
- `cn()` (`src/lib/cn.js`, tailwind-merge) combines class names so a later class overrides a conflicting one.
- The Filter popover, Sort menu and date picker follow the look and behaviour of shadcn/ui components
  (Popover, ToggleGroup, DropdownMenu, Calendar), written without extra UI libraries.
- When hosting, send unknown paths to `index.html` (SPA fallback) so links like `/cars/dacia-duster` work on refresh.
