# Ooi Chong Hao’s portfolio

[ooichonghao.com](https://ooichonghao.com) is a light-only static site built with Astro, TypeScript and CSS. The three sections, project details and external links are in the exported HTML. The small browser scripts handle navigation, search, filtering, the featured projects and the Singapore clock.

## Local development

Use Node.js 24 as specified in `.node-version`.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

The build writes to `out/`. Cloudflare Pages watches `main` and runs `npm run build` for the public site.

## Content and artwork

- Edit `src/data/portfolio.ts` for contact links, projects, events and the About section. A link with `enabled: false` is hidden.
- A project with a `highlight` uses its first two enabled links and the corresponding WebP cover in `public/`. Put the main action first.
- The desk illustration uses `desk.png` and `blink.png`. Reduced motion disables the blink. The tiles in `sprites.png` are 20 pixels wide and follow the order of `tiles` in the data file.
- The five covers use art from [Sunset Shift](https://github.com/chonghaoooi/sunset-shift), [360° Room Hunt](https://github.com/chonghaoooi/ROOM_HUNTERS), [MemWorker](https://github.com/NachikethReddyY/MemWorker), [AgniBot](https://github.com/AgniAnt/AgniBot) and [kaki](https://github.com/chonghaoooi/kaki). The racing still was captured with the score overlay hidden.
- `profile.jpg` is the About portrait and `share.png` is the 1200 × 630 social preview. All fonts and images load locally.
