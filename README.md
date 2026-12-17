# 🎵 Music Service — Финальный проект

Веб-приложение для поиска музыкальных исполнителей и их альбомов через открытый **Deezer API**. Проект объединяет дизайн-систему, адаптивную вёрстку, работу с асинхронными данными, локальное хранилище и доступность интерфейса.

---

## 🔗 Демо и материалы
- **Live-версия (Vercel):** [Открыть приложение](https://ui-final-project-five.vercel.app/)
- **Репозиторий (GitHub):** [kolodin777/UI-final-project](https://github.com/kolodin777/UI-final-project)
- **Дизайн в Figma:** [Открыть макет в Figma](https://www.figma.com/design/wWG1r3WzJMR4lAQQENI4Bu/final-project---kolodin?t=gRJxukM8SjsjHeg4-1)
---

## ✨ Возможности

- **Поиск исполнителей** через Deezer API (JSONP, обход CORS без бэкенда)
- **Просмотр альбомов** выбранного исполнителя
- **Избранное** с сохранением в `localStorage`
- **Светлая и тёмная темы** с переключателем в шапке (☀ / ☾)
- **4 состояния интерфейса:** загрузка, ошибка, пустой результат, успех
- **Адаптивная вёрстка** под Desktop, Tablet и Mobile
- **Анимации:** появление карточек, hover-эффекты, поддержка `prefers-reduced-motion`
- **Доступность:** `alt` для изображений, `aria-label` для иконок, навигация с клавиатуры, контраст ≥ 4.5:1

---

## 🛠️ Технологии

- **Vite** — сборка и dev-сервер
- **TypeScript** — типизация данных и состояний
- **SCSS** — стили по методологии БЭМ
- **Deezer API** — внешний источник данных
- **localStorage** — хранение избранных исполнителей

---

## 📁 Структура проекта

    final-project/
    ├── README.md
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── main.ts
        ├── api/
        │   └── deezer.ts
        ├── storage/
        │   └── favorites.ts
        ├── types/
        │   └── deezer.ts
        ├── ui/
        │   └── render.ts
        └── styles/
            ├── main.scss
            ├── _tokens.scss
            ├── _reset.scss
            └── components/
                ├── _button.scss
                ├── _field.scss
                ├── _card.scss
                ├── _badge.scss
                └── _alert.scss

---

## 🚀 Запуск

Установка зависимостей и запуск dev-сервера:

    npm install
    npm run dev

Сборка production-версии:

    npm run build
    npm run preview

---

## 📊 Качество и доступность (Lighthouse)

- **Performance:** 97
- **Accessibility:** 100
- Контраст текста и фона ≥ 4.5:1
- Клавиатурная навигация и фокус-стили
- Альтернативные описания для всех изображений
<img width="974" height="279" alt="image" src="https://github.com/user-attachments/assets/ac5b6c16-beb2-42f9-bd8b-6e5320b0cbfe" />


---

## 👤 Автор

**Колодин Илья**  
Курс: UX/UI дизайн  
Лабораторная работа № 18 — Финальный проект
