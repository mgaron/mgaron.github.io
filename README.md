# Mike Garon’s personal site

A mobile-first application directory built with Vue 3, TypeScript, Vite, and Tailwind CSS, matching the stack in `../game-mortal`.

## Development

Use Node.js 24 LTS (also used by CI). Node type definitions track this runtime.

```sh
npm ci
npm run dev
```

Run `npm run dev:host` to listen on all IPv4 interfaces. On another device on the same network, open the network URL Vite prints. The default `npm run dev` stays local.

The root is the new directory. `/mortal/`, `/fall25/`, and `/discus/` serve the existing static applications. Cards use one column on mobile, two from 768px, and three from 1100px. The default Featured order places Toxic Teammate immediately before Mortal Discus; the sort selector also supports random, newest, oldest, and title.

## Autumn Leaves

Open `/fall26/` in the development or preview server. This Vue app is a second Vite entry. Its full-resolution 2026 JPEGs and WebP previews are copied into the build. Downloads for 2025 link to the existing `/fall25/photos/` directory. No network requests to a weather service or local photo imports are needed to build the site.

- `npm run fall:weather` refreshes the May 1 through December 21 daily [Open-Meteo archive](https://open-meteo.com/en/docs/historical-weather-api) for both years at 42.347, −71.125, Eastern time. Data adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `npm run fall:photos` uses `~/Downloads/fall2026` by default. Pass another JPEG folder with `npm run fall:photos -- /path/to/photos`. The importer reads local EXIF capture dates, measures both seasons using the same 100 × 100 HSV sample, and writes thumbnails and the manifest. Colors describe the entire frame. Daily and period color shares weight each photo equally.
- The importer removes GPS tags from 2026 downloads with ExifTool before copying them into the repository. The build also strips GPS tags from the deployed 2025 downloads and coordinates from the deployed 2025 manifest. The 2025 source archive still contains location data. Use `npm run preview` after building to check the public files. The bundled ExifTool requires Perl on macOS or Linux.
- With the preview server running, `npm run test:fall` checks responsive layouts, year comparisons, filtering and original downloads in Chrome.

## Search and ratings

Search matches words across titles, paths, model names and review notes. Choose **Highest rated** or **Lowest rated** to rank the collection. Unrated cards come last. Visitors can select the stars beneath a game title to read Mike’s review.

The public site shows published reviews only. It leaves any older drafts in browser storage untouched. In the local editor, use **My local drafts** to return to editing from the public view. When viewing drafts, personal ratings take precedence over public ones for sorting and search. **Export** saves a JSON backup. **Import** merges by collection ID and asks before replacing existing entries.

After the first visit to the production site, look for **Collection ready offline** in the footer. The service worker caches the index and previews so you can browse published reviews offline. Games may still need a connection. To test this locally, run `npm run build`, start `npm run preview`, then run `npm run test:reviews` in another terminal. Set `TEST_DRAFT_URL` to a separate local `npm run dev` URL to also exercise private editing.

## Publish a review as the site owner

1. Run `npm run reviews` in this checkout and open [the local editor](http://127.0.0.1:5188/). It uses a separate browser storage area. To reuse an existing backup, choose **Import** in the editor. Importing keeps drafts private.
2. Choose **Rate & review** on a game. Give it 1–5 stars, add the model and notes about what went well or wrong, and choose **Save draft**. You can do this offline. Back up drafts before clearing browser storage.
3. When online, choose **Publish review** on that card, check the preview, then choose **Publish to site**. The editor uses your local Git credentials to commit only `src/published-reviews.json` and push to `origin/main`. Start with main in sync and that file clean. Follow the [Pages deployment](https://github.com/mgaron/mgaron.github.io/actions/workflows/pages.yml) to see when the update goes live.
4. Use **Publish changes** to update the review or **Unlist** to remove it from the collection. Unlisting keeps your draft. Published versions remain in public Git history. Deleting a local draft leaves any published review in place.

The editor listens on loopback only. Keep it on this device and stop it with Ctrl+C when done. The public site and regular development servers have no publishing endpoint.

## Catalog and previews

`npm run dev` and `npm run build` discover top-level application folders containing `index.html`, extract their HTML titles, and generate `src/catalog.json`. Add another built application folder to include it automatically.

Applications may include `build-info.json` with a source `hash` and a build `date`; the catalog prefers these explicit values. Toxic Teammate uses its latest source commit and the local build date.

Applications without explicit metadata use publish history. The displayed build hash and date therefore identify the latest **publish commit affecting that application’s folder**, using its Git commit timestamp (displayed in UTC). They are not invented source hashes or compilation timestamps. Uncommitted applications show “unpublished.” A full Git history is required for accurate metadata; the Pages workflow fetches it.

With the development server running and Google Chrome installed, capture actual rendered application pages:

```sh
npm run screenshots
```

Capture only one application with `npm run screenshots -- toxic-teammate`.

Alternatively use `PREVIEW_BASE_URL=https://mgaron.github.io npm run screenshots`. The script loads each application at a 1200 × 900 viewport, waits for its scene to render, and saves its screenshot to `public/previews/`. Commit updated previews whenever a microapplication changes. `CHROME_CHANNEL` can override the Playwright browser channel.

## Build and deploy

```sh
npm test
npm run build
npm run preview
```

With the preview server running, run `npm run test:browser` to check responsive layouts, images, sorting, and every application route in Google Chrome. Set `TEST_BASE_URL` to use another server.

Dependencies use current compatible releases. TypeScript stays on 6.x because the Vue type checker does not support TypeScript 7 yet. Tailwind stays on 3.4 to preserve existing styles and browser support; Tailwind 4 requires a separate styling and browser compatibility migration.

The build writes the directory and all microapplication files into `dist/`, preserving their absolute paths. Source application folders are never emptied by the build.

The included GitHub Pages workflow builds and deploys on pushes to `main`. In repository Settings → Pages, select **GitHub Actions** as the build source. Existing microapplication publishing scripts can keep copying their builds into their respective folders and committing them; each push then rebuilds the catalog and the complete Pages artifact.


The default branch is `main`. The `github-pages` environment permits deployments from `main` only. Microapplication publishers should clone the remote default branch and push its current branch (as the Mortal publisher does), or explicitly target `main`.

To update an existing checkout that still uses the former branch name:

```sh
git fetch origin
git branch -m master main
git branch --set-upstream-to=origin/main main
git remote set-head origin -a
```

Update any separate Fall25 or Discus publishing checkout or automation that explicitly targets the former branch before publishing again.
