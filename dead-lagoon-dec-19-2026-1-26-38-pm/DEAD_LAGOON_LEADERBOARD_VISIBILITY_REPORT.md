# DEAD LAGOON - Leaderboard Visibility Report

Дата перевірки: 2026-12-27

## Причина проблеми

Published GitHub Pages repository did not contain the current `LeaderboardPage.tsx`, `#leaderboard` route, leaderboard navigation links, or the full current source set. The live JavaScript bundle did not contain `Leaderboard` and direct `/#leaderboard` loading rendered the old home page.

The old successful deployment was:

- commit `982fef6921a550508100d7b3e32e260701474366`
- run `50819037109`

## Виправлення

- Synced the current source tree to `cheradey1/dead-lagoon-site`.
- Verified `src/App.tsx` handles `#leaderboard`.
- Added/verified Leaderboard links in desktop and mobile `Navbar`.
- Verified the Footer routes to `#leaderboard`.
- Added a clear HTTP 404 unavailable state in `LeaderboardPage`.
- Configured `VITE_PROGRESSION_API_ORIGIN` as a GitHub Actions repository variable.
- Preserved desktop table and mobile card layouts.
- Updated `package.json` and `package-lock.json` so GitHub Actions can complete `npm ci`.

## Змінені файли

- `dead-lagoon-dec-19-2026-1-26-38-pm/src/App.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/src/components/Navbar.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/src/components/Footer.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/src/components/LeaderboardPage.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/package.json`
- `dead-lagoon-dec-19-2026-1-26-38-pm/package-lock.json`
- `.github/workflows/deploy.yml`

## Git commit

Feature/source commit: `4100313244e88be191e04fb0dfe3b819ea874b86`

Dependency/report commit: `b902f0d322e30addd4829d310add0738576c23bd`

## GitHub Pages deployment

Status: successful

- Run `52104854689`: successful, commit `b902f0d322e30addd4829d310add0738576c23bd`
- API-origin redeploy run `52105059836`: successful, workflow dispatch, live build completed

Deployment URL: `https://cheradey1.github.io/dead-lagoon-site/`

## Direct route result

Direct URL: `https://cheradey1.github.io/dead-lagoon-site/#leaderboard`

Result: passed. The published page renders `Global Leaderboard` and no longer falls back to the home-page content.

The live bundle now includes `Global Leaderboard`, `leaderboard`, and the unavailable state.

## API result

The production leaderboard endpoint is not browser-accessible from GitHub Pages because the current API response lacks CORS `Access-Control-Allow-Origin` for `https://cheradey1.github.io`.

Browser result:

- request: `GET https://api.13.140.170.88.sslip.io/v1/leaderboard?page=1&pageSize=50`
- console: CORS policy blocked; no `Access-Control-Allow-Origin` header
- page state: `Leaderboard unavailable`
- message: `The leaderboard is unavailable because the network or server could not be reached.`
- Retry control: present

No fake players or test statistics were added.

The frontend also has explicit handling for HTTP 404:

`The global leaderboard is temporarily unavailable. Please try again later.`

## Mobile result

Verified at viewport `390 x 844`.

Result:

- direct hash route renders;
- mobile navigation drawer is available;
- leaderboard heading and unavailable state render in the narrow layout;
- Retry control and Footer remain accessible;
- no desktop table overflow is present;
- the mobile card layout remains implemented for successful API responses.

## JavaScript console

No application JavaScript exception was observed. The relevant live API issue is a browser CORS network error from the production API origin. Existing third-party media warnings, including YouTube codec/request warnings, are unrelated to the leaderboard route.
