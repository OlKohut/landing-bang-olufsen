# Keepsake — landing page (Vite + Pug + SCSS)

Адаптивний лендінг дизайн-агенції Keepsake. Лабораторна робота №9: той самий дизайн, що й у lab-07 (завдання 4), але з професійним робочим процесом: Pug, модульний SCSS, PostCSS, оптимізовані зображення, лінтери та Git hooks.

**Демо:** https://olkohut.github.io/landing-keepsake-vite/

## Вимоги до середовища

- Node.js LTS (не нижче 20)
- npm

## Команди

| Команда                       | Що робить                                                                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------- |
| `npm install`                 | встановлює залежності й підключає Git hooks (husky)                                          |
| `npm run dev`                 | dev-сервер Vite з гарячим перезавантаженням                                                  |
| `npm run build`               | збирає сайт у `dist/` (мініфікований CSS, хешовані файли)                                    |
| `npm run preview`             | локально відкриває зібраний `dist/`                                                          |
| `npm run format`              | форматує весь проєкт через Prettier                                                          |
| `npm run lint`                | Stylelint для `.scss` і `prettier --check` для всього проєкту                                |
| `npm run lint:styles:fix`     | Stylelint з автовиправленням                                                                 |
| `npm run images`              | з `images-src/` генерує AVIF, WebP і JPEG у двох ширинах (400w, 800w) у `src/assets/images/` |
| `npm run images:placeholders` | створює вихідні заготовки зображень у `images-src/`                                          |

## Структура проєкту

```
landing-keepsake-vite/
├── .husky/                  # pre-commit хук (lint-staged)
├── .github/workflows/       # деплой на GitHub Pages
├── images-src/              # вихідні зображення (JPEG)
├── scripts/                 # Node-скрипти (sharp)
├── src/
│   ├── assets/images/       # AVIF, WebP, JPEG у кількох ширинах (генерує npm run images)
│   ├── components/          # header, footer, logo, navigation, sections/*.pug
│   ├── data/                # дані секцій (масиви об'єктів)
│   ├── includes/            # fonts, meta, head
│   ├── layouts/main.pug     # базовий макет
│   ├── mixins/              # Pug-міксини
│   ├── pages/index.pug      # сторінка, що успадковує макет
│   ├── scripts/             # JS (форма підписки)
│   └── styles/
│       ├── utils/           # змінні, map-и, функція rem(), міксини
│       ├── base/            # :root, reset, типографіка, helpers
│       ├── layout/          # контейнер, секції
│       ├── components/      # один БЕМ-блок = один файл
│       └── main.scss        # єдина точка входу
├── .browserslistrc
├── .prettierrc / .prettierignore
├── .stylelintrc.json
├── .lintstagedrc.json
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Архітектура Pug

Уся розмітка генерується з Pug, у `dist/index.html` немає жодного рядка, написаного вручну.

- **Наслідування:** `layouts/main.pug` містить блоки `meta`, `title`, `fonts`, `styles`, `data`, `header`, `content`, `footer`, `scripts`. Сторінка `pages/index.pug` робить `extends` і перевизначає блоки.
- **`append` / `prepend`:** `append meta` додає description та Open Graph-теги, `prepend scripts` підключає скрипт форми.
- **`include`:** шапка, футер і кожна секція лендінгу лежать в окремих файлах.
- **Дані:** навігація, категорії фільтра, роботи, послуги, статистика, відгук, записи журналу, колонки футера та соцмережі зберігаються як масиви об'єктів у `src/data/`.
- **Ітерація:** повторювані елементи виводяться через `each` (у тому числі з індексом). Розмітка картки пишеться один раз.
- **Міксини (`src/mixins/`):** `+btn` (посилання або `<button>`, модифікатори, `block` і `&attributes`), `+icon(name)` (вибір SVG через `case`/`when`), `+picture(...)` (адаптивне зображення), `+work-card(work)`, `+post-card(post)`, `+socials(items)`.
- **Умови та інтерполяція:** `if`/`else`, `case`/`when`, шаблонні рядки в атрибутах, `#{...}` у тексті, службові коментарі `//-`.

## Архітектура SCSS

- Лише `@use` і `@forward` (`@import` не використовується). Кожна папка має `index.scss`, який реекспортує partials; `main.scss` — єдина точка входу.
- **`utils/`:** map-и `$breakpoints`, `$colors`, `$fonts`; функція `rem()` (на `sass:math`); міксин `mq()` (mobile first, лише `min-width`, значення з map-а); міксини `visually-hidden`, `focus-ring`, `flex-center`.
- **`base/_root.scss`:** кольори й шрифти з map-ів через `@each` генеруються в CSS custom properties; розміри змінюються на брейкпоінтах.
- **БЕМ:** елементи та модифікатори пишуться через `&__` і `&--`, вкладеність не глибша за 3 рівні, без `id` у селекторах і без `!important`. Вендорні префікси вручну не пишуться.
- Sass-змінні існують лише під час компіляції, а CSS custom properties працюють у браузері (їх можна змінювати в DevTools та в media-запитах), тому в проєкті використано обидва види.

## Використані інструменти

| Інструмент                                   | Навіщо                                                    |
| -------------------------------------------- | --------------------------------------------------------- |
| Vite                                         | dev-сервер і збірка, мініфікація CSS, хешування файлів    |
| Pug + `@vituum/vite-plugin-pug`              | шаблонізатор: розмітка з макетів, даних і міксинів        |
| Sass                                         | препроцесор: модулі, змінні, map-и, міксини, функції      |
| PostCSS + Autoprefixer                       | постпроцесор: додає вендорні префікси під обрані браузери |
| Browserslist                                 | список цільових браузерів для Autoprefixer                |
| sharp                                        | генерація AVIF, WebP та JPEG у кількох розмірах           |
| Prettier + `@prettier/plugin-pug`            | автоматичне форматування (включно з `.pug`)               |
| Stylelint + `stylelint-config-standard-scss` | перевірка стилів і правило для БЕМ-класів                 |
| husky + lint-staged                          | `pre-commit` хук, що перевіряє лише змінені файли         |
| GitHub Actions                               | збірка й публікація на GitHub Pages                       |

Усе, що потрібне лише для збирання й перевірок, лежить у `devDependencies`: у готовому `dist/` ці пакети не використовуються.

## Цільові браузери (Browserslist)

```
last 2 Chrome versions
last 2 Firefox versions
last 2 Edge versions
last 2 Safari versions
last 2 iOS versions
```

Фактичний список (`npx browserslist`): Chrome 158 і 157, Edge 157 і 156, Firefox 161 і 160, Safari 27.2 і 27.1, iOS Safari 27.2 і 27.1. Для цього списку Autoprefixer, зокрема, додає префікс для `user-select` (`npx autoprefixer --info`).

## Оптимізація: розміри до і після

### CSS

| Етап                                                                             | Розмір           |
| -------------------------------------------------------------------------------- | ---------------- |
| Скомпільований Sass (`sass src/styles/main.scss`, без мініфікації)               | 18 539 Б         |
| `dist/assets/main-*.css` після `npm run build` (Autoprefixer + мініфікація Vite) | 15 119 Б         |
| Економія                                                                         | 3 420 Б (≈ 18 %) |

### Зображення (приклад: `work-01`, 800 px)

| Формат                                   | Розмір  | Відносно вихідного JPEG |
| ---------------------------------------- | ------- | ----------------------- |
| Вихідний JPEG (`images-src/work-01.jpg`) | 8 825 Б | —                       |
| JPEG після `sharp` (mozjpeg, q80)        | 4 770 Б | −46 %                   |
| WebP                                     | 2 266 Б | −74 %                   |
| AVIF                                     | 1 837 Б | −79 %                   |

Вихідні зображення в репозиторії — заготовки з однотонним фоном, тому стискаються особливо добре. Для реальних фотографій різниця між форматами буде меншою, але порядок збережеться: AVIF < WebP < JPEG.

Кожне зображення виводиться через `<picture>`: спершу `<source type="image/avif">`, потім `<source type="image/webp">`, запасний `<img>` з JPEG; `srcset` у двох ширинах (400w і 800w) із `sizes`, `width` і `height` проти зсуву макета, `loading="lazy"` для карток нижче першого екрана.

## Якість коду

- Prettier форматує `.pug`, `.scss`, `.js`, `.json`, `.md`.
- Stylelint перевіряє БЕМ-шаблон назв класів (`block`, `block__element`, `block--modifier`), вкладеність (`max-nesting-depth: 3`), відсутність `id` і `!important`.
- `pre-commit` хук (husky + lint-staged) блокує коміт, якщо Stylelint знаходить помилку.
