# The Men's Saloon — Khanewal

Premium black-and-gold grooming landing page for **The Men's Saloon** (Block #7, Street #2, Near Shahzad Sweets, Khanewal, Punjab, Pakistan), featuring custom emblem branding, curated photography, service filtering, interactive gallery lightbox, and direct WhatsApp click-to-chat appointment requests.

## Tech Stack

- React 19 + TypeScript
- TanStack Start + TanStack Router
- Tailwind CSS v4
- Vite + Nitro (Vercel Build Output API v3 preset)
- Vitest + Testing Library

## Local Development

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Quality Checks

```sh
npm run test
npm run lint
npm run build
```

## Deploy to Vercel

This project is pre-configured for **Vercel** via `vite.config.ts` (`nitro: { preset: "vercel" }`) and `vercel.json`.

1. Push this repository to **GitHub**:
   ```sh
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git branch -M main
   git push -u origin main
   ```
2. Open [vercel.com/new](https://vercel.com/new), import your GitHub repository, and click **Deploy**.
3. No extra environment variables are required — appointment requests open directly via WhatsApp click-to-chat.

## Project Structure

- `src/routes/index.tsx` — Single scrolling landing page (Hero, About, Services, Why Us, Gallery, Reviews, Booking, Contact, Footer)
- `src/routes/__root.tsx` — Document shell, fonts, favicon, and base metadata
- `src/styles.css` — Black-and-gold semantic design tokens and responsive layout styles
- `src/lib/appointment.ts` — WhatsApp appointment URL builder
- `public/images/` — Custom gold emblem logo and cohesive salon photography
