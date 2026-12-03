# Visual Master website

Built with [Nuxt](https://nuxt.com).

## Setup

```bash
npm install
```

## Development

```bash
npm run dev        # http://localhost:3000
```

## Production

```bash
npm run build      # server build
npm run generate   # static site
npm run preview    # preview the production build
```

## Styling (Tailwind CSS v4)

Design tokens (colours, fonts, the `desk` breakpoint) live in `app/assets/css/main.css` under `@theme`.

Each section is wrapped in `<DesignStage :height="…">`, which lays its content out on the
1100-px-wide design. From the `desk` breakpoint (900px) up, **one Tailwind spacing unit equals
one pixel of the design**, so positions and sizes are copied straight from the design file:

```html
<img class="desk:absolute desk:left-489 desk:top-6 desk:w-605" …>
<h1 class="desk:fs-95">…</h1>   <!-- fs-* = font size in design pixels -->
```

Unprefixed classes are the stacked mobile layout.

## Structure

- `app/pages/` – routes (file-based routing)
- `app/layouts/` – page layouts
- `app/components/` – auto-imported components
- `app/assets/css/` – global styles
- `public/` – static files served as-is
