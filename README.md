# Охрана труда · Московский Политех

Портал для самостоятельного обучения, проверки знаний и публикации PDF. Интерфейс на React и TypeScript, API на Express и PostgreSQL.

[Архитектура](docs/architecture.md) · [HTTP API](docs/api.md) · [Макеты](https://www.figma.com/design/87sWtEsMIO2Q49L44JOWUC/occupational-safety?node-id=1-3)

## Первый запуск

Нужны Node.js 24+ и PostgreSQL. Установите зависимости из корня проекта.

```sh
npm ci --prefix backend
npm ci --prefix frontend
cd backend
cp -n .env.example .env
```

Укажите в backend/.env свой DATABASE_URL. Для пустой локальной базы под текущей ролью можно выполнить `createdb site_pd_dev` и указать `postgresql://localhost:5432/site_pd_dev`. При подключении существующей базы сделайте резервную копию. Мигратор ожидает историю node-pg-migrate. Для ручной схемы без pgmigrations сначала сверьте её с миграциями.

Из backend выполните

```sh
npm run migrate up
npm run dev
```

Во втором терминале из корня запустите `npm run dev --prefix frontend`. Откройте http://localhost:5173. Vite проксирует /api на порт 3000.

## Первое наполнение

Зарегистрируйте личный аккаунт. Все новые пользователи имеют роль user. В нужной базе назначьте первого администратора, заменив адрес на зарегистрированный.

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com' RETURNING id, email;
```

Обновите страницу. В меню откройте «Управление», создайте тест и отметьте правильные варианты. Для файлов выберите «Добавить файл» и нужный раздел. На чистой базе каталог пуст. Общего пароля администратора нет.

Ограничения времени нет. Одна открытая попытка на тест, повторные прохождения доступны после завершения. Черновики ответов хранятся в sessionStorage текущей вкладки. После закрытия вкладки сервер помнит попытку, но выбранные варианты могут потеряться. Старые файлы должны находиться внутри storage в корне проекта.

## Проверки и сборка

Из корня проекта выполните

```sh
npm test --prefix backend
node --test frontend/test/*.test.mjs
npm run build --prefix backend
npm run lint --prefix frontend
npm run build --prefix frontend
npm start --prefix backend
```

После сборки сервер отдаёт сайт и API на одном порту. В режиме production нужны HTTPS и NODE_ENV=production для Secure cookie. Внешнюю публикацию, резервное копирование, ограничение частоты запросов и проверку загружаемых PDF на вредоносное содержимое нужно настроить отдельно.

Интеграционный тест создаёт данные. Используйте отдельную одноразовую базу, например из каталога backend

```sh
createdb site_pd_check
export TEST_DATABASE_URL=postgresql://localhost:5432/site_pd_check
DATABASE_URL="$TEST_DATABASE_URL" npm run migrate up
npm test
```

Без TEST_DATABASE_URL выполняются модульные тесты и проверки импортов.
