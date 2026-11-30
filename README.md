# Prawn Farming & Prawn Feed Website

A 3D-enhanced business website for a prawn farming and prawn feed company. It is built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Lucide icons and React Three Fiber (three.js).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

`npm run build` exports the whole site as plain static files into the `out/` folder, so it can be hosted on any static host.

### Deploy on Render (Static Site)

| Setting | Value |
| --- | --- |
| Build Command | `npm install && npm run build` |
| Publish Directory | `out` |

The same `out` folder works on Netlify, Cloudflare Pages, GitHub Pages or Vercel.

## Before going live: replace the placeholders

| What | Where |
| --- | --- |
| Company name, tagline, phone, **WhatsApp number**, email, address, map location, hours, social links, website URL | `src/config/site.ts` |
| Feed products and categories (names, pellet sizes, packs, descriptions, optional photos) | `src/data/products.ts` |
| Pond cards, farm sections and the farming process | `src/data/farms.ts` |
| Farming solutions (set `enabled: false` to hide a service) | `src/data/solutions.ts` |
| Gallery photos, captions and categories | `src/data/gallery.ts` |
| Growth stages next to the 3D prawn | `src/data/growth.ts` |
| About page wording | `src/app/about/page.tsx` |

**WhatsApp number format:** digits only, country code first, with no `+` or spaces. For example, `919876543210`. Every WhatsApp button on the site uses this one number. Each button opens WhatsApp with a pre-filled message: the app on phones, or WhatsApp Web on desktop.

**Website URL:** set `url` in `site.ts` to your real domain. The sitemap, canonical links and social share previews use it.

**Product photos:** add a photo to `public/images/products/`. Then set `image: "/images/products/your-file.jpg"` on that product. Without a photo, a pack illustration in the category colour is shown.

## 3D scenes

All 3D models are built in code, so no model files need to be downloaded. They live in `src/components/three/`:

- `FarmScene.tsx` is the farm diorama on the home and farms pages: ponds, animated water, paddlewheel aerators, palms, the feed store and a moving truck.
- `Prawn.tsx` and `PrawnScene.tsx` make the animated prawn. It grows when a visitor picks a growth stage.
- `FeedScene.tsx` shows the feed bag. Its label is drawn from your product data and it has falling pellets.
- `PondCutawayScene.tsx` is the pond cross-section on the Farming Solutions page, with clickable hotspots.

How the scenes behave:

- Each scene loads only when it scrolls into view and pauses when it is off-screen.
- A photo shows while a scene loads, and stays if the device can't run 3D.
- On phones, drag-to-rotate is switched off so page scrolling stays smooth.
- Visitors who prefer reduced motion get a still scene.

## Photo credits

The starter photos are free-licence stock images from Pexels and Unsplash. You can use them commercially without attribution. They are placeholders: replace them with photos of your own ponds, feed and team as soon as you can. The people in them are not connected to your business.

Pexels photographers: Quang Nguyen Vinh, Tom Fisk, Pok Rie, Léster Lau, Juber Ahmed Sahel, Mahmudul Hasan, Viet Chi Go, ManojMk Brucelee, Manoo Media, Rabiul Islam, RDNE Stock project, Jubair Hosen Junet, Ferdous Hasan, sabbir ahmed.

Unsplash photographers: Ibnu Al Rasyid, Trương Tuyết Ly.

There was no free stock photo of post-larvae or juvenile prawns, so add your own for the "growth stages" content.
