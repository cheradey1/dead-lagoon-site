# DEAD LAGOON — Leaderboard Visibility Report

Дата перевірки: 2026-12-27

## Причина проблеми

Публічний репозиторій GitHub Pages містив застарілий bundle і не містив поточний `LeaderboardPage.tsx`, маршрут `#leaderboard`, посилання навігації та повний поточний набір вихідних файлів. Пряме відкриття `/#leaderboard` завантажувало головну сторінку, а публічний JS не містив рядків Leaderboard.

У цьому стані останній успішний deployment від 2026-12-21 публікував стару версію сайту.

## Виправлення

- Синхронізовано поточний набір `src/` у репозиторій GitHub Pages.
- Підтверджено та опубліковано hash-route `#leaderboard` у `src/App.tsx`.
- Підтверджено посилання Leaderboard у desktop/mobile навігації `src/components/Navbar.tsx`.
- Підтверджено посилання Footer на `#leaderboard` у `src/components/Footer.tsx`.
- Додано/оновлено адаптивну desktop-таблицю та mobile-картки у `src/components/LeaderboardPage.tsx`.
- Додано зрозуміле повідомлення для HTTP 404: «The global leaderboard is temporarily unavailable. Please try again later.»
- Налаштовано build-time змінну `VITE_PROGRESSION_API_ORIGIN` у GitHub Actions workflow.
- Виправлено несумісність lockfile та `esbuild` для чистого `npm ci` deployment.
- Збережено існуючі legal routes, інші секції та адаптивну верстку.

## Змінені файли

- `dead-lagoon-dec-19-2026-1-26-38-pm/src/App.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/src/components/Navbar.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/src/components/Footer.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/src/components/LeaderboardPage.tsx`
- `dead-lagoon-dec-19-2026-1-26-38-pm/package.json`
- `dead-lagoon-dec-19-2026-1-26-38-pm/package-lock.json`
- `.github/workflows/deploy.yml`

## Git коміти

- Leaderboard visibility commit: `21cebee6b64cc2d11a0297ce47622abf3f7fee86`
- Full source synchronization commit: `4100313244e88be191e04fb0dfe3b819ea874b86`
- Dependency lock correction commit: буде оновлено після цього commit

## API і помилки

Прямий production API перевірено раніше: поточний endpoint `GET https://api.13.140.170.88.sslip.io/v1/leaderboard?page=1&pageSize=50` повертає HTTP 404.

Сторінка не створює фейкових гравців і не підставляє тестові дані. Для 404 показується зрозуміле тимчасове повідомлення з можливістю retry.

## GitHub Pages deployment

Перший новий run `52104462093` не пройшов через відсутні поточні source-файли в published-репозиторії.
Після повної синхронізації run `52104629946` не пройшов через несинхронізований npm lockfile. Lockfile тепер оновлено сумісною версією esbuild.
Фінальний deployment статус і GitHub Actions run будуть доповнені після успішного run.

## Перевірка маршруту

До виправлення пряме відкриття `/#leaderboard` показувало головну сторінку без Leaderboard, що підтверджено браузерним snapshot і відсутністю рядків Leaderboard у live bundle.
Після успішного deployment пряме відкриття буде перевірено повторно в desktop/mobile viewport.

## Перевірка мобільної версії

Код Leaderboard зберігає окрему mobile-карткову верстку для viewport нижче `md` та desktop таблицю для ширини `md` і вище. Фінальна візуальна перевірка очікує успішного deployment.
