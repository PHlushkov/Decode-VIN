# VIN Decoder

SPA для розшифровки автомобільних VIN-кодів через відкрите API [NHTSA vPIC](https://vpic.nhtsa.dot.gov/api/).

## Посилання

- **Repository:** [https://github.com/PHlushkov/Decode-VIN](https://github.com/PHlushkov/Decode-VIN)
- **Live demo:** [https://decode-vin-kappa.vercel.app/](https://decode-vin-kappa.vercel.app/)

## Функціонал

- розшифровка VIN через NHTSA `Decode VIN`
- валідація форми (не порожнє, максимум 17 символів, без заборонених символів `I`, `O`, `Q`)
- відображення помилок валідації та поля `Message` з відповіді API
- історія з 3 останніх VIN (localStorage) з можливістю повторного перегляду результатів
- список результатів лише зі змінними, у яких `Value` заповнено
- сторінка всіх vehicle variables з пагінацією
- сторінка детального опису змінної
- невідомі маршрути редіректять на `/`
- SPA fallback на Vercel (`vercel.json`) для коректного refresh маршрутів

## Сторінки

| Route                    | Опис                                       |
| ------------------------ | ------------------------------------------ |
| `/`                      | Форма VIN, історія, результати розшифровки |
| `/variables`             | Список усіх змінних                        |
| `/variables/:variableId` | Опис конкретної змінної                    |
| `*`                      | Невідомий маршрут → редірект на `/`        |

## Стек

- React + TypeScript (Vite)
- TanStack Query
- React Router
- Axios
- Zod
- Tailwind CSS + shadcn/ui
- Prettier + Husky + lint-staged
- Oxlint

## Локальний запуск

### Вимоги

- Node.js 20+
- npm

### Кроки

```bash
# 1. Клонувати репозиторій
git clone https://github.com/PHlushkov/Decode-VIN.git
cd Decode-VIN

# 2. Встановити залежності
npm install

# 3. Створити .env
cp .env.example .env

# 4. Запустити dev-сервер
npm run dev
```

Додаток відкриється на [http://localhost:5173](http://localhost:5173).

### Корисні команди

```bash
npm run dev           # локальна розробка
npm run build         # production build
npm run preview       # перегляд production build
npm run lint          # перевірка коду (oxlint)
npm run format        # форматування Prettier
npm run format:check  # перевірка форматування
```

### Git hooks

- `pre-commit` — Prettier + Oxlint для staged-файлів (`lint-staged`)
- `pre-push` — `npm run lint`

### Змінні середовища

| Змінна                    | Опис                                                  |
| ------------------------- | ----------------------------------------------------- |
| `VITE_NHTSA_API_BASE_URL` | Base URL NHTSA API (`https://vpic.nhtsa.dot.gov/api`) |

## Приклади VIN для перевірки

- `1FTFW1CT5DFC10312`
- `JN1AZ4EH7DM430111`
- `WDDGF3BB4DF968608`
- `WVGEK9BP3CD010788`

## Структура проєкту

```text
src/
  components/
    ui/           # компоненти shadcn/ui (лише потрібні: button, input, label)
    layout/       # layout застосунку
    shared/       # спільні UI-блоки
    vin/          # feature-компоненти decode VIN
    variables/    # feature-компоненти variables
  constants/      # routes, storage, pagination
  lib/api/        # config, types, services, queries
  pages/          # сторінки застосунку
  providers/      # React Query + Router
```

`src/components/ui` — папка для компонентів **shadcn/ui**. Сюди додаються лише ті компоненти, які реально використовуються в проєкті (через `npx shadcn@latest add <name>`), без зайвих залежностей з бібліотеки.

## API

- Decode VIN: `/vehicles/decodevin/{vin}?format=json`
- Vehicle Variables List: `/vehicles/getvehiclevariablelist?format=json`
