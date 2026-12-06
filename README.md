# Roxanne Mustafa · Portfolio

Vite and React Router portfolio deployed through Vercel. Production is [roxannemustafa.com](https://www.roxannemustafa.com/); pull requests get their own preview.

```sh
npm ci
npm run dev
npm run check
```

`npm run check` runs lint, TypeScript, and the production build. Use `npm run preview` to check the built site and direct routes. Vite generates route-specific SEO heads, sitemap and robots files from `src/seo/config.ts`; the React app renders the page content.

The running site's shared visual styles are in `src/styles/globals.css`. Use the [Website Style Guide](https://www.figma.com/design/ZLxo5fuzwB9k42JtUckWPk/?node-id=2111-758) as the design reference; use the [audit](docs/design-system-audit.md) to distinguish published behavior, review changes and explorations. When changing a shared visual rule, update the code and applicable Figma specimens together and test both mobile and desktop.
