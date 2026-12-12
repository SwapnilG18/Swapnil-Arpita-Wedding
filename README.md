# Swapnil & Arpita — Wedding Invitation

A mobile-first, royal-maroon and antique-gold wedding invitation built with React, Vite, Framer Motion, CSS animations and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

The deployable site is generated in `dist/`. Deploy that folder to any static HTTPS host such as Vercel, Netlify or Cloudflare Pages. For Vercel, import this project and use `npm run build` with output directory `dist`.

## Optional wedding music

The music player is wired to `/music/wedding-instrumental.mp3`, starts only after a guest taps Play Music, and uses a comfortable low volume. No copyrighted song is bundled. Add an instrumental track that you own or are licensed to use at:

`public/music/wedding-instrumental.mp3`

## WhatsApp preview

`index.html` includes Open Graph metadata and points to `public/wedding-preview.svg`. After deployment, replace the relative Open Graph image path with the full public HTTPS URL if your hosting platform requires absolute URLs. For the best WhatsApp preview, use a 1200×630 JPG/PNG hosted at that public URL and update `og:image`.

## Personalization notes

All names, family details, dates, venues and phone numbers are entered exactly as provided. The countdown uses India Standard Time (UTC+05:30). Google Maps opens a search for the supplied Telai Celebration Hall address.
