# my-ui-course

Монорепозиторий UI-библиотеки: компоненты `Button` и `Calendar` с темами, локалями, тестами и Storybook.

## Требования

- Node.js 20 или новее
- npm 10 или новее

## Установка

```bash
npm install
```

Команда устанавливает зависимости корня и workspace `library`.

## Тесты

```bash
npm test
```

Запускает Vitest один раз (`vitest run`). Тесты лежат рядом с кодом:

- `library/src/components/Calendar/tests/calendarGrid.test.ts` — юнит-тесты сетки месяца
- `library/src/components/Button/tests/Button.test.tsx` — клик по кнопке и disabled
- `library/src/components/Calendar/tests/Calendar.test.tsx` — переход с ноября на декабрь и выбор 15-го числа

## Storybook

```bash
npm run storybook
```

Storybook откроется на [http://localhost:6006](http://localhost:6006).

Статическая сборка:

```bash
npm run build-storybook
```

Результат складывается в `storybook-static/`.

### Где лежат примеры и документация

- **Components / Button** — истории `Playground`, `VariantsMatrix`, `WithIcon`, `CustomThemeTokens`
- **Components / Calendar** — истории `Default`, `WithInitialValue`, `WithConstraints`
- Вкладка **Docs** у каждого компонента (Autodocs): короткое описание, таблица пропсов и пример использования. У календаря пример показывает подключение `ThemeProvider` и `LocaleContext` и получение выбранной даты через `onValueChange`.
- Панель **Controls** — меняет пропсы выбранной истории: у кнопки вариант, размер и disabled; у календаря даты и ограничения.
- Панель **Actions** — показывает вызовы `onClick`, `onValueChange` и `onMonthChange`.
- Панель **Accessibility** (addon-a11y) — результаты проверки доступности истории.

Тема и локаль переключаются в тулбаре Storybook (`Theme`, `Locale`). Если тулбар скрыт, значения можно задать в URL:

```text
http://localhost:6006/?path=/story/components-calendar--default&globals=theme:dark;locale=ar
```

## Сборка библиотеки

```bash
npm run build
```

Собирает `library` и складывает ES-модуль, CSS и декларации типов в `library/dist`:

- `library/dist/index.js`
- `library/dist/my-ui-library.css`
- `library/dist/index.d.ts`

Только библиотека:

```bash
npm run build:library
```

## Линтинг

```bash
npm run lint
```

## Структура

```text
library/src/
  components/Button/
    stories/
    tests/
  components/Calendar/
    stories/
    tests/
  icons/
  theme/
  locale.ts
  index.ts
.storybook/
  main.ts
  preview.tsx
  preview.css
  StoryStage.tsx
```

Публичный API библиотеки экспортируется из `library/src/index.ts`: `Button`, `Calendar`, `ThemeProvider`, `ThemeContext`, локали `ruRU`, `enUS`, `arEG`, `LocaleContext`, `useLocale` и типы.
