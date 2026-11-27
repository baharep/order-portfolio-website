# Order portfolio website

Bahar Emampour's site for taking orders for personal portfolio websites. It is separate from her own portfolio ([baharemampour.vercel.app](https://baharemampour.vercel.app)), which links here from its footer.

## Pages

- `/` — one screen: headline, one large button to the form, and a footer with links to the portfolio and Instagram.
- `/order` — a bilingual (English / فارسی) brief. The client describes themselves, their goal and audience, the sections and content they want, the photos and files they will send, a color palette (eight presets or their own colors), a heading font style, a logo type, references and timing. Only a name and a way to reach them are required. The answers become a summary in the chosen language; one button copies it and opens Telegram ([t.me/baharep92](https://t.me/baharep92)), where the client pastes it and sends their photos. Unsent answers are kept in the client's browser; nothing is stored on a server.

The full list of questions and the decisions behind the site are in [`plan.md`](./plan.md).

## Editing

- Questions (both languages): `src/data/order-form.ts`. Add, remove or reorder questions there; the form and the summary follow.
- Colors and shared styles: `src/styles/site.css` (dark + lime).
- Header with the language switch: `src/components/BilingualHeader.astro`. Footer: `src/components/SiteFooter.astro`.
- Bilingual text: `<T t={{ en: "…", fa: "…" }} />` from `src/components/T.astro`.

## Development

```sh
npm install
npm run dev
```

```sh
npm run check   # type and template checks
npm test        # production build + tests
```

## Deployment

Static Astro site. Import the GitHub repository in Vercel with the Astro preset; no environment variables are needed. Live at [order-portfolio-website.vercel.app](https://order-portfolio-website.vercel.app) (`site` in `astro.config.mjs`). The portfolio footer links here.
