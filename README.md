# Daft Punk Fan Archive

A local React, TypeScript, and Vite fan site based on Josphat’s 2019 project. The seven archive HTML files live one directory above this app.

## Run locally

Use Node.js 22.12+ or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run build` to type-check and build into `dist/`, or `npm run preview` to serve that production build locally.

## Structure

- `src/catalog.ts` holds the four studio albums and the eight original gallery tracks in order.
- `src/deepArchive.ts` holds the breakup timeline, collaborations, remixes and side projects, each with a linked source. Add new entries to the relevant topic as the archive grows.
- `src/main.tsx` contains the page shell and section components. A future Shop can use a new section and navigation entry, or its own route.
- `src/style.css` holds shared design tokens, layout, and responsive styles. The visual direction uses a record-sleeve portrait and stacked track rows, with dark chrome and a gold accent.

## The 2019 pages

The seven original HTML files remain in the local school-project folder. This repository contains the modern app and a screenshot of the original gallery heading. The old contact page contains personal details, and its companion form references a missing PHP handler.

| Original file | Where the material lives now |
| --- | --- |
| `index.html` | The hero, navigation, and Start here links |
| `home.html` | Early career in History & credits, and the Homework entry in Album eras |
| `daftpunk project.html` | Album eras, Beyond the studio, and History & credits |
| `gallery.html` | Photos, the 2019 playlist, and the retrospective screenshot |
| `About Us.html` | The 2019 edition and the independent fan-project credit |
| `Contact Us.html` | Preserved in the local school archive |
| `form.html` | Preserved in the local school archive |

The app automatically follows the device’s system appearance setting.

## Sources and media

- History and playlist selection draw from the original `home.html`, `daftpunk project.html`, and `gallery.html`. The four album entries and the Alive 2007 note link to their [official catalog pages](https://www.daftpunk.com/).
- The 2013 hero photograph is by Sony Music Entertainment, distributed via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Daft_Punk_in_2013.jpg) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The site uses a resized copy and crops it in the hero.
- The photo archive uses resized Creative Commons photographs from Wikimedia Commons. Each caption links to the source and license. The gallery crops photos to a consistent ratio, and each image opens the full local copy.
- The career milestones link to the official release pages for Alive 2007 and TRON: Legacy and the official Epilogue film.
- Playlist rows load one privacy-enhanced YouTube player at a time, after a track is selected. Each track also links directly to its official upload. “Get Lucky” and “Within” use official audio. Playback depends on YouTube availability.
