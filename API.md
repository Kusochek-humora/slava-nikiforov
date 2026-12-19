# REST API бекенда для лендинга

Лендингу нужны два **публичных** эндпоинта, оба `GET`, без авторизации и ключей.
Данные (афиша и видео) комик ведёт сам в админке: `https://<BACKEND_URL>/admin/`.

## Базовый URL

```
https://<BACKEND_URL>
```

`<BACKEND_URL>` — адрес бекенда комика (например `api.example.ru`). Лучше вынести в переменную окружения фронта:

```env
VITE_API_URL=https://api.example.ru
```

> **CORS.** Бекенд отвечает только доменам из своего списка `CORS_ORIGINS`.
> Домен лендинга (и `http://localhost:5173` для разработки) должен быть там прописан,
> иначе браузер заблокирует запрос. Разрешены только `GET`/`HEAD`.

## Общее

- Формат: JSON, UTF-8.
- Ответы кешируются на 60 секунд (`Cache-Control: public, max-age=60`), правки в админке на сайте появятся не мгновенно.
- Лимит: 200 запросов в минуту с одного IP. При превышении — `429`.
- Ошибок валидации у публичных эндпоинтов нет: всегда `200` и массив (возможно, пустой).
  **Пустой массив — нормальный ответ**, показывайте заглушку или скрывайте секцию.

---

## `GET /api/public/shows`

Афиша: **только опубликованные концерты с датой от сегодняшнего дня**, уже отсортированные по дате и времени (ближайшие первыми). Прошедшие приходить не будут.

### Ответ `200`

```json
[
  {
    "id": 12,
    "poster": "https://api.example.ru/uploads/3f2c…e1.jpg",
    "city": "Москва",
    "address": "ул. Тверская, 1, клуб «Название»",
    "date": "2027-02-14",
    "time": "19:30",
    "ticketUrl": "https://tickets.example/event/12",
    "note": "Концерт перенесён с 7 февраля"
  }
]
```

| Поле | Тип | Описание |
|---|---|---|
| `id` | `number` | Идентификатор, годится для `:key` |
| `poster` | `string \| null` | Абсолютная ссылка на афишу. `null`, если не загружена, нужна заглушка |
| `city` | `string` | Город |
| `address` | `string` | Адрес/площадка |
| `date` | `string` | Дата `YYYY-MM-DD` (без часового пояса, это локальная дата концерта) |
| `time` | `string` | Время `HH:MM`, 24 часа |
| `ticketUrl` | `string \| null` | Ссылка на агрегатор билетов. `null` — кнопку «Купить билет» не показывать |
| `note` | `string` | Свободный текст от комика (например, «перенесён на…», «sold out»). Пустая строка `""`, если заметки нет. Выводить как **обычный текст** (не `v-html`), переносы строк возможны (`white-space: pre-line`) |

---

## `GET /api/public/videos`

Видео, которые комик выбрал для показа на сайте, **уже в нужном порядке**. Сортировать на фронте не нужно.

### Ответ `200`

```json
[
  {
    "id": 5,
    "title": "Новый сет про переезд",
    "poster": "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
    "embedUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "publishedAt": "2026-12-14T17:06:47+00:00"
  }
]
```

| Поле | Тип | Описание |
|---|---|---|
| `id` | `number` | Идентификатор |
| `title` | `string` | Название. Может быть пустой строкой у видео, добавленных вручную |
| `poster` | `string \| null` | Превью. Для YouTube это `i.ytimg.com`, для своих видео может быть `null` |
| `embedUrl` | `string` | **Готовый URL для `<iframe src>`**, уже проверен бекендом. HTML iframe собирать самим |
| `publishedAt` | `string \| null` | ISO-дата публикации. `null` у видео, добавленных вручную |

Хосты `embedUrl`: `youtube.com`, `player.vimeo.com`, `rutube.ru`, `vk.com`/`vkvideo.ru`.

### Как вставлять

```html
<iframe
  :src="video.embedUrl"
  loading="lazy"
  allowfullscreen
  allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
  referrerpolicy="strict-origin-when-cross-origin"
></iframe>
```

Для быстрой загрузки страницы удобно сначала показывать `poster`, а iframe подставлять по клику («lite embed»). Постер у YouTube-видео всегда есть.

> Если на лендинге включён CSP, разрешите `frame-src` для хостов выше и `img-src` для `i.ytimg.com` и самого бекенда (постеры афиши).

---

## `GET /api/public/health` *(необязательно)*

`{ "ok": true, "youtube": true }` — бекенд жив; `youtube` показывает, задан ли YouTube-канал. Нужен только для диагностики.

---

## Типы (TypeScript)

```ts
export interface Show {
  id: number;
  poster: string | null;
  city: string;
  address: string;
  date: string;        // YYYY-MM-DD
  time: string;        // HH:MM
  ticketUrl: string | null;
  note: string;
}

export interface Video {
  id: number;
  title: string;
  poster: string | null;
  embedUrl: string;
  publishedAt: string | null;
}
```

## Пример клиента (Vue 3 + TS + Pinia)

```ts
// src/api.ts
const BASE = import.meta.env.VITE_API_URL;

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json() as Promise<T>;
}

export const getShows = () => get<Show[]>('/api/public/shows');
export const getVideos = () => get<Video[]>('/api/public/videos');
```

```ts
// src/stores/content.ts
import { defineStore } from 'pinia';
import { getShows, getVideos } from '../api';
import type { Show, Video } from '../types';

export const useContent = defineStore('content', {
  state: () => ({ shows: [] as Show[], videos: [] as Video[], loaded: false, failed: false }),
  actions: {
    async load() {
      try {
        [this.shows, this.videos] = await Promise.all([getShows(), getVideos()]);
      } catch {
        this.failed = true;   // сайт не должен ломаться, если бекенд недоступен
      } finally {
        this.loaded = true;
      }
    },
  },
});
```

### Форматирование даты

`date` приходит как `YYYY-MM-DD` без времени. Не делайте `new Date(date)`, иначе из-за часового пояса день может сдвинуться. Добавляйте `T00:00:00` (локальное время):

```ts
const fmt = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
// "2027-02-14" → "14 февраля"
```

## Чек-лист фронтенда

- [ ] `VITE_API_URL` задан для dev и prod, домен лендинга добавлен в `CORS_ORIGINS` бекенда
- [ ] Пустые афиша/видео: секция скрыта или показана заглушка
- [ ] `poster === null` и `ticketUrl === null` обработаны
- [ ] `note` показывается заметно (перенос/отмена), если не пустая
- [ ] Бекенд недоступен: страница всё равно открывается
- [ ] `note` и `title` выводятся как текст, без `v-html`
