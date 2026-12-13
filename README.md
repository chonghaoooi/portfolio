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
- The Marina Bay illustration and the navigation icons are original SVGs. The project list uses 20-pixel tiles in `sprites.png` in the order of `tiles` in the data file.
- The [Room Hunters gallery entry](https://justbuildlah-gallery.vercel.app/#p148) supplies the winning result, submission image and its phone crop. The [project write-up](src/pages/projects/room-hunters.astro) illustrates the retry behaviour in the team’s [multiplayer test](https://github.com/chonghaoooi/ROOM_HUNTERS/blob/main/tests/multiplayer.test.ts).
- The remaining covers use art from [MemWorker](https://github.com/NachikethReddyY/MemWorker), [AgniBot](https://github.com/AgniAnt/AgniBot), [kaki](https://github.com/chonghaoooi/kaki) and [Sunset Shift](https://github.com/chonghaoooi/sunset-shift). The MemWorker scene adapts the team’s app mascot to illustrate the voice-to-reminder workflow. The racing still was captured with the score overlay hidden.
- `profile.jpg` is the About portrait and `share.png` is the 1200 × 630 social preview. All fonts and images load locally.
