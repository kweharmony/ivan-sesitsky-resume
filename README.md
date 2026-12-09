# Иван Сесицкий — резюме

[Открыть резюме](https://kweharmony.github.io/ivan-sesitsky-resume/)

Резюме на русском языке с портфолио, образованием и научной работой. В схеме на первом экране можно выбрать этап и увидеть пример из проекта. Навыки со стрелкой открывают подборку работ по технологии. У KITTI доступно сравнение моделей по двум метрикам. Превью Phaos и Mestia запускаются без звука, когда карточки появляются на экране. «Скачать PDF» загружает резюме на одном листе A4, а «Печать» открывает диалог печати браузера.

## Локальный запуск

```sh
npm ci
npm run dev
```

Содержимое проектов и список навыков находятся в `src/profile.js`. Команда `npm run build` собирает сайт в `dist`. GitHub Actions публикует эту папку после изменений в `main`.

## Компоненты

Интерфейс использует адаптированные компоненты [shadcn/ui](https://ui.shadcn.com/docs/components), сетку [Bento Grid от Magic UI](https://magicui.design/docs/components/bento-grid), примитивы [Radix UI](https://www.radix-ui.com/), иконки [Lucide](https://lucide.dev/) и шрифт [Inter](https://rsms.me/inter/). Условия использования компонентов приведены в [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
