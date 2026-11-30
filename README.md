# personal-page

Personal portfolio site (React + TypeScript + Vite + Tailwind CSS v4), Czech by default with an
English version, dark and light themes. A plain SPA: `npm run build` produces a static `dist/`.

Design: "Night trail" (see `docs/blueprint/`, gitignored). Accessibility target: WCAG 2.2 AA, see
`CLAUDE.md`.

## Setup

```sh
nvm use          # Node 24, from .nvmrc
npm install
cp .env.example .env   # VITE_APP_ENV=dev or prod
npm run dev      # http://localhost:5173
```

## API

Data that is not part of the build (translations, common content, the profile photo) comes
from the API server on the same domain. Every request is a `GET /api/{VITE_APP_ENV}/{slug}` through `apiGet` in
`src/apis/apiClient.ts`; endpoint wrappers (e.g. `src/apis/profileApi.ts`) only add the slug.

- `VITE_APP_ENV` (`dev` | `prod`) is read from `.env`, or from `process.env` when building on
  the server. `npm run dev` and `npm run build` fail if it is missing or invalid.
- Requests use relative URLs. The Vite dev server proxies `/api` to `http://localhost:3000`;
  in production nginx (or the backend) serves `/api` on the same domain.
- Before the first render `loadContent` (`src/services/contentLoader.ts`) fetches `cs`, `en` and
  `common` (`src/apis/localesApi.ts`) and sets up i18next. If any of them fails, a bilingual error
  page with a "Try again" button is shown instead (its text is bundled, see `loadErrorText.ts`).

## Scripts

| Command                          | What it does                                      |
| -------------------------------- | ------------------------------------------------- |
| `npm run dev`                    | Vite dev server                                   |
| `npm run build`                  | Typecheck + production build into `dist/`         |
| `npm run preview`                | Serve `dist/` locally                             |
| `npm run typecheck`              | `tsc -b`                                          |
| `npm run lint`                   | ESLint                                            |
| `npm run format`                 | Prettier (write); `format:check` only checks      |
| `npm run locales:key-validation` | Keys missing / obsolete in `en.json` vs `cs.json` |
| `npm test`                       | Vitest in watch mode                              |
| `npm run test:run`               | Vitest, single run (also the pre-push hook)       |
| `npx playwright test`            | E2E smoke tests (build + serve + Chrome)          |

## Tests

Vitest + React Testing Library (jsdom). Tests live in `__tests__/` next to the code. Logic
(utils, contrast service) is written test-first.

End-to-end smoke tests (`e2e/smoke.spec.ts`, Playwright with the system Chrome,
`channel: 'chrome'`) build the app, serve it on port 4173 and check that it opens, the main page
renders, the navigation works on desktop and mobile, and every route opens. They run against the
real dev API (`VITE_APP_ENV=dev`, `vite preview` proxies `/api` to `http://localhost:3000`), so
start the API server first. Run them with `npx playwright test`.

## Content and placeholders

- Copy: served by the API as `cs`, `en` (text that differs) and `common` (URLs, company names,
  stack, project order, terminal output).
- Settings: `src/config/siteConfig.ts` → `IT_START_DATE` (`mm-yyyy`, drives the years of React
  everywhere) and `IS_OPEN_TO_WORK` (shows or hides the availability badge).
- Images: screenshots are bundled from `public/images/`; the profile photo is fetched from the
  API. `ImagePlaceholder` stands in while a file is missing or the photo is loading.
- Colors: `src/styles/theme.css` is the single source of tokens. The contrast report
  (`/accessibility`) measures them at runtime; when you add, rename or remove a color token,
  update `PAIR_DEFINITIONS` in `src/services/contrastReportService.ts`.

## Deploy (Ubuntu VPS + nginx)

Build, copy `dist/` to the server and use the SPA fallback so client-side routes work:

```nginx
server {
    server_name example.com;
    root /var/www/personal-page/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;   # the API server
    }

    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```
