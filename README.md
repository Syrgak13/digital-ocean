# Full-Stack на DigitalOcean

Готовый шаблон под лабораторную работу:

- Frontend: React + Vite
- Backend API: Node.js + Express
- PostgreSQL: Docker container
- Nginx: reverse proxy на порту 80
- GitHub Actions: автодеплой по `git push` в `main`

## Что лежит в проекте

- `frontend/` — клиентское приложение
- `backend/` — API и работа с PostgreSQL
- `docker-compose.yml` — запуск всех сервисов
- `nginx.conf` — маршрутизация запросов
- `.github/workflows/deploy.yml` — автодеплой

## Как запустить локально или на сервере

```bash
docker-compose up -d --build
```

Открыть в браузере:

- `http://YOUR_SERVER_IP/`
- `http://YOUR_SERVER_IP/api/health`

## Что делает приложение

- показывает состояние backend и базы данных;
- позволяет добавлять задачи;
- сохраняет задачи в PostgreSQL;
- позволяет отмечать задачу выполненной;
- позволяет удалять задачу.

## API

- `GET /api/health`
- `GET /api/todos`
- `POST /api/todos`
- `PATCH /api/todos/:id/toggle`
- `DELETE /api/todos/:id`

## Что менять под свой прошлый проект

Если на Railway у тебя был не todo-app, а другой full-stack проект, то:
- оставь эту Docker-схему;
- замени UI во `frontend/src/App.jsx`;
- замени логику API в `backend/server.js`;
- путь к базе и Nginx оставь как есть.

## GitHub Secrets

Добавь в репозиторий:

- `SERVER_IP` — IP твоего Droplet
- `SSH_PRIVATE_KEY` — приватный SSH ключ

## Что проверять перед сдачей

1. `docker ps` показывает 4 контейнера.
2. `http://IP` открывает frontend.
3. `http://IP/api/health` отвечает JSON.
4. После перезапуска контейнеров данные в PostgreSQL не пропадают.





