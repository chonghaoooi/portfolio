# Ooi Chong Hao’s portfolio

[ooichonghao.com](https://ooichonghao.com) is a light-only static site built with Astro, TypeScript and CSS. A sticky profile sits beside the biography, team photos, skills, projects and hackathons on desktop. On phones the profile comes first. The examples and full project index remain readable without JavaScript.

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
- Each skill group includes a project example. Its `project` field matches a project title and its optional `link` matches a source label on that project. The separate `learning` list covers topics currently being studied.
- Each project's `type` describes its origin. Use Hackathon or Coursework for event and school submissions, including group work. Use Team project for other collaborations and Personal for individual work. The separate `category` describes the technical area.
- A project with a `highlight` uses its first two enabled links and the corresponding WebP cover in `public/`. Put the main action first.
- The Marina Bay illustration, Room Hunters backdrop and navigation icons are original SVGs. The project index shows six entries by default. Search and category filters cover the full list.
- The [JustBuildLah gallery](https://justbuildlah-gallery.vercel.app/#p148) lists 110 Prompt Builders submissions and marks Room Hunters as the winner. The phone screenshot comes from that entry. The [case study](src/pages/projects/room-hunters.astro) illustrates camera cropping and the retry behaviour in the team’s [multiplayer test](https://github.com/chonghaoooi/ROOM_HUNTERS/blob/main/tests/multiplayer.test.ts).
- The remaining covers use art from [MemWorker](https://github.com/NachikethReddyY/MemWorker), [AgniBot](https://github.com/AgniAnt/AgniBot) and [kaki](https://github.com/chonghaoooi/kaki). The MemWorker scene adapts the team’s app mascot to illustrate the voice-to-reminder workflow.
- `profile-ralphthon.webp` is a 200 × 200 crop of the rooftop selfie in `public/photos/ralphthon-selfie.jpg`. The social preview is `share.png` (1200 × 630). All fonts and images load locally.
- The [photo gallery](src/pages/photos.astro) pairs events with albums in [photos.ts](src/data/photos.ts). The eight images in `public/photos/` come from the JustBuildLah event gallery (photos 275 and 271) and public posts by Khant Zay, Chong Hao Ooi and Cheng Jun Tee. Each album links to its source. The portfolio uses local copies because LinkedIn image URLs expire.
