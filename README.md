# Jesus Lovers Network

The website of Jesus Lovers Network — *the world is our parish*.

Built with [Astro](https://astro.build) as a fast static site, ready to host on Vercel.

## Editing the content

Almost all the words on the site live in [`src/data/site.ts`](src/data/site.ts):
vision, mission, values, programmes, gallery captions, testimonies, partnership
details and social handles. Photos live in `src/assets/images/` and are resized
and compressed automatically when the site is built.

## Running it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the finished site to dist/
```

## Hosting on Vercel

Import this GitHub repository in Vercel. It detects Astro automatically — no
settings needed. Every push to `main` goes live. Add a custom domain under
**Project → Settings → Domains**, then update `site` in `astro.config.mjs`.
