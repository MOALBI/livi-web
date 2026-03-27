# Livi Solutions — Web

Fresh React + Tailwind CSS project with a bilingual (English/Hebrew) landing page and a language toggle (including RTL support).

### Project structure (single HTML source)

| What | Role |
|------|------|
| **`index.html`** (repo root) | The **only** HTML file you edit. Vite uses it for `npm run dev`. |
| **`dist/`** | **Build output only** — created by `npm run build`. Do not edit `dist/index.html` by hand; it is regenerated every build. You can delete the whole `dist` folder; run `npm run build` again when you need a fresh build. |

See **`מבנה-פרויקט.txt`** (Hebrew) for the same explanation.

## Run locally

```bash
npm install
npm run dev
```

Then open **http://localhost:5173** in the browser.

### Opening from disk (`file://`) in Chrome

The **`index.html` in the project root** is only for the dev server (it loads `/src/main.tsx`). **Do not** double‑click it — you will only see a loading-style background or the warning box.

To preview the built site without a server:

1. Run **`npm run build`**
2. Open **`dist/index.html`** (one large file, ~240 KB), **not** the small root `index.html`
3. Or run **`npm run build:open`** / double‑click **`open-dist-in-browser.bat`** (builds, then opens `dist/index.html`)

See also **`public/OPEN-FROM-FOLDER-README.txt`** (copied into `dist/` on build).

## Customize content

- Update bilingual text and contact details in `src/lib/i18n.ts`.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
