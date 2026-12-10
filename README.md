# app-example-git-autodeploy-nest

Минимальное backend-приложение на NestJS (Node.js) для тестирования подключения репозитория по ссылке и автодеплоя в Timeweb Cloud Apps.

## Настройки в Apps (Node.js + NestJS)
- **Build command:** `npm run build`
- **Run command:** `npm run start:prod`
- **Порт:** `PORT` (по умолчанию `3000`)

## Эндпоинты
- `GET /` — `{ status: "ok", version: "v1", message: "Git URL auto-deploy NestJS example" }`
- `GET /health` — `{ status: "ok" }`

## Как проверить автодеплой
1. Запушьте этот репозиторий в любой Git-хостинг (GitVerse / GitFlic / self-hosted GitLab / GitHub и т.д.) и подключите в Apps по ссылке (с ключом/логином+паролем или без, если публичный).
2. Создайте приложение с включённым автодеплоем (или переключите между коммитом и автодеплоем в настройках).
3. Измените `version` (например, `v1` -> `v2`) в `src/app.controller.ts`, закоммитьте и запушьте в отслеживаемую ветку — после срабатывания крона на `/` вернётся новая версия.
