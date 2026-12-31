# Tan Phat · Developer portfolio

A React and Vite site with 9 selected projects on the home page and 15 entries in the catalog. Twelve projects include interactive flows, architecture diagrams and source walkthroughs. Three team projects have shorter summaries.

## Run locally

The tested environment uses Node.js 24.22.3 and npm 11.19.1. Install from the project lockfile, including development dependencies.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. The site uses bundled content and local simulations. It needs no API keys, backend, database or sibling repositories. Live demo and GitHub links open external sites. A demo may require sign-in or take time to start.

## Test the production build

```sh
npm run test:projects
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

In a second terminal, run the optional Chromium checks from the project root. The commands below use a local tools directory on Linux or macOS and leave the application lockfile unchanged.

```sh
mkdir -p qa.local
npm install --prefix qa.local --no-save playwright@1.66.1
./qa.local/node_modules/.bin/playwright install chromium --only-shell
node tests/browser.mjs http://127.0.0.1:4173/
```

[Browser checks](tests/browser.mjs) cover the catalog, all detail routes, theme persistence, keyboard navigation, diagrams, source steps, shared links, layout at four widths and the equivalent viewport for 200% desktop zoom. They prevent external requests and save screenshots and measurements to `qa.local/browser/`. Stop Vite with Ctrl+C. [Data tests](tests/projects.test.mjs) check the media, navigation and simulation logic without a browser.

## Update a project

- Edit [projects.json](src/data/projects.json) for metadata, gallery captions, architecture, file paths and scenarios. Keep slugs stable for shared URLs. Set `sourceUnavailable` when a repository cannot be opened publicly. Remove it after confirming guest access and update the corresponding test.
- Put original screenshots under `public/projects/<slug>/`, set each shot's `src` and `alt`, then run `npm run projects:images`. This rebuilds WebP covers, previews and thumbnails and updates image metadata. Keep illustration-only covers alongside their project files. Include the generated files and JSON together.
- Update [simulations.js](src/data/simulations.js) and its tests for changes to flow logic. Keep examples local and use sample data.
- Keep `public/fonts/` and the font license in the build inputs. Historical HTML prototypes, local QA files and build output are optional for development.

## Static hosting

Publish `dist/` at the domain root. Serve existing files first, including images under `/projects/`. For browser navigation to application routes, fall back to `/index.html` while preserving the query string. The [Netlify rewrites](public/_redirects) cover the catalog and single project slugs. Asset paths such as /projects/spotify/cover.webp are served directly. Verify these requests on the actual host after configuring it.

| Path | Expected result |
| --- | --- |
| `/projects?category=Backend` | Six projects with the Backend filter selected |
| `/projects/youtube-api?category=Backend&view=architecture` | Architecture remains selected after a hard refresh |
| `/projects/codesync?view=source` | Source steps open and link to the corresponding files |
| `/projects/spotify/cover.webp` | WebP image |
| `/projects/unknown` | In-app 404 with a return link |

The browser router and asset URLs assume a root deployment. A subdirectory installation would need coordinated changes to routing and asset paths. Local preview cannot verify a hosting provider's rewrite rules.
