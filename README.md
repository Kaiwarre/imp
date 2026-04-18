<div align="center">

# IMPERIAL

### Искусство роскошной жизни

Элитная недвижимость · Дизайн интерьера · Премиальные резиденции

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square&logo=greensock&logoColor=black)

</div>

---

## О проекте

**Imperial** — премиум-лендинг для бренда элитной недвижимости и дизайна интерьера. Сайт сочетает кинематографичную типографику, плавный скролл и микро-анимации, формируя атмосферу тихой роскоши.

## Возможности

- **Cinematic Preloader** — вступительная анимация с плавной передачей управления.
- **Smooth Scroll** на базе Lenis с кастомным индикатором прогресса.
- **Custom Cursor** и **Magnetic Buttons** для премиального feel'а.
- **Parallax Hero** с плавающими частицами, вотермарком и вращающимся текстом.
- **Мультиязычность** — русский и английский через `LanguageContext`.
- **Анимации по скроллу** через Framer Motion и GSAP ScrollTrigger.
- **Секции**: Hero · Marquee · About · Services · Portfolio · Stats · Philosophy · Contact · Footer.
- **Адаптивность** — от mobile до 4K, с декоративными элементами и vignette-эффектами.

## Стек

| Слой        | Технологии                                              |
| ----------- | ------------------------------------------------------- |
| Framework   | Next.js 16 (App Router) · React 19                      |
| Язык        | TypeScript 5                                            |
| Стили       | Tailwind CSS 4 · CSS Variables · кастомные анимации     |
| Анимации    | Framer Motion 12 · GSAP 3 · Lenis                       |
| Типографика | Playfair Display · Inter (cyrillic + latin)             |

## Запуск

```bash
# установка зависимостей
npm install

# dev-режим
npm run dev

# production сборка
npm run build
npm start
```

Открой [http://localhost:3000](http://localhost:3000) — сайт готов.

## Структура

```
app/
 ├─ layout.tsx        # root layout, шрифты, i18n-провайдер
 ├─ page.tsx          # композиция секций
 └─ globals.css       # токены, анимации, утилиты
components/
 ├─ Hero, About, Services, Portfolio, Stats, Philosophy, Contact, Footer
 ├─ Preloader, SmoothScroll, CustomCursor, NoiseOverlay
 └─ MagneticButton, RotatingText, CrownIcon, Marquee, ScrollProgress
lib/
 └─ LanguageContext.tsx
```

## Дизайн-система

- **Палитра**: глубокий `#0a0a0a`, золото `#c9a96e`, приглушённые серые.
- **Типографика**: крупные heading'и Playfair Display, читаемый корпус Inter.
- **Движение**: staggered reveal, параллакс, magnetic hover, easing `[0.65, 0, 0.35, 1]`.

---

<div align="center">

**Est. 2009** · Luxury Real Estate & Interior Design

</div>
