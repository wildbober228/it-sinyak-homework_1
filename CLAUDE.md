# Homework 1

React 19 + MobX + TypeScript + Vite, стили — CSS Modules, роутинг —
react-router в hash-режиме, линтер и форматтер — Biome.

## Архитектура

Перед любой разработкой (новая фича, компонент, стор, хук, перенос кода)
сверяйся с правилами из `ARCHITECTURE.md` и следуй им. Если задача
противоречит правилам — сначала скажи об этом, а не отступай от них молча.

@ARCHITECTURE.md

После изменений `npm run check:fix` и `npm run typecheck` должны проходить
без ошибок.

## Бэкенд

Go-сервер лежит в `../Backend`, у него свои `CLAUDE.md` и `ARCHITECTURE.md`.
Локально фронт ходит на `http://localhost:8080` (`.env.development`), прод —
на Render (`.env.production`). Запуск бэка — `make run` в `../Backend` или
конфигурация `api` из `.claude/launch.json`. Изменил контракт API — после
правок должны проходить и проверки фронта, и `make check` бэка.

Вход — по email через `/api/session`, токен лежит в `localStorage` и уходит
в заголовке `Authorization`. Перезапуск бэка стирает сессии и избранное:
после него фронт сам переходит в режим гостя, войти нужно заново.

## Навыки

`.claude/skills/react-best-practices` — копия `skills/react-best-practices` из
[vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills),
коммит `1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62`, лицензия MIT
(`LICENSE` в папке навыка). Обновляй копированием каталога целиком; навык
исключён из Biome.

Проект — клиентское SPA на Vite: применяй категории `async-`, `client-`,
`rerender-`, `rendering-`, `js-`, `advanced-`. Правила `ARCHITECTURE.md` имеют
приоритет над навыком.
