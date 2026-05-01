# SubSentinel AI — Phase 3: Real Integrations

**SubSentinel AI** is a premium fintech-style subscription & free-trial defense application.

## Current Phase: Phase 3 Complete

### Phase 3 Deliverables Implemented
- ✅ New Integrations view with Gmail, Outlook, PayPal cards
- ✅ Simulated OAuth 2.0 consent flow with realistic modals
- ✅ Connect / Disconnect / Sync Now functionality (fully persisted)
- ✅ CSV statement import with drag & drop parsing
- ✅ Live connection status badges and sync timestamps
- ✅ Enterprise security messaging (AES-256, read-only OAuth, local CSV processing)
- ✅ All Phase 1 + Phase 2 features preserved and enhanced

### How to Run
Open `index.html` directly in any browser (no build step required).  
The app is 100% self-contained with Tailwind, Chart.js, and Font Awesome via CDN.

For the React + Vite scaffold (future production migration), see `src/` and run `npm run dev`.

## Project Status
- **Phase 1**: Beautiful clickable MVP prototype with mock data, all pages, modals, AI simulation
- **Phase 2**: Local persistence, forms, reminders, export/reset
- **Phase 3**: Real integrations (OAuth simulation, CSV import, connected accounts) — **CURRENT**
- **Next (Phase 4)**: Full React refactor + real backend + actual OAuth SDKs

Built following the official SubSentinel Blueprint.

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
