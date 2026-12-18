# app-example-deploy-redesign

Тестовое React + Vite приложение для проверки редизайна деплоя в Timeweb Cloud Apps.

## Настройки сборки (Timeweb Cloud Apps)

- **Language / Framework**: JavaScript / React
- **Build command**: `npm run build`
- **Index dir**: `/build`

## Ветки для тестирования деплоя

- `main` — базовая стабильная ветка (синяя тема, `1.0.0` → `1.1.0`)
- `develop` — ветка разработки (янтарная тема, инспектор `VITE_*`, `1.2.0-dev.1` → `1.2.0-dev.3`)
- `feature/dark-theme` — фича-ветка от `develop` (тёмная тема + переключатель, `1.2.0-dark.1` → `1.2.0-dark.3`)
- `release/v2` — релизная ветка v2 от `main` (фиолетовая тема, чеклист деплоя, `2.0.0-rc.1` → `2.0.0-rc.3`)

## Локальный запуск

```bash
npm install
npm run dev
npm run build
```
