# EG-Web-Core Developer & Release Quick Guide

This guide covers contributor workflows for adding components, hooks, and services, running standalone verification checks, and publishing new **`eg-web-core`** releases.

> **Full API Reference:** For complete props tables, class methods, hook signatures, and code examples, see the **[Complete Documentation Handbook](./complete-guide/README.md)**.

---

## 🏗️ 1. Architecture & Core Principles

`eg-web-core` is the shared React 18 + TypeScript component library, design token engine, charts suite, and client services framework consumed across web applications (`eg1.in`, `mchess.eg1.in`, `av.eg1.in`).

```mermaid
flowchart TD
    subgraph Core["eg-web-core (Shared Base Library)"]
        Tokens["Design Tokens & Theming (src/tokens/ & src/theme/)"]
        Components["UI Primitives, Layout & Charts (src/components/)"]
        Hooks["Custom React Hooks (src/hooks/)"]
        Services["Client Services & Helpers (src/services/)"]
    end

    subgraph Consumers["Consumer Websites (React 18 + Vite)"]
        EG1["eg1.in (Main Portal)"]
        MCHESS["mchess.eg1.in (Chess Platform)"]
        AV["av.eg1.in (Antivirus Portal)"]
    end

    Tokens --> Consumers
    Components --> Consumers
    Hooks --> Consumers
    Services --> Consumers
```

### Core Directives:
1. **Website-Agnostic with Neutral Defaults:** Never hardcode site-specific branding, emails, or exclusive routes inside `eg-web-core`. Expose props and registration methods (such as `DataCache.registerStoragePrefix()` and `DataCache.registerAppSlugs()`).
2. **Backward Compatibility:** Additive props and non-breaking defaults must preserve existing consumer integrations.

---

## 🛠️ 2. Adding a New UI Component

```mermaid
flowchart LR
    Step1["1. Create Component (src/components/.../MyComponent.tsx)"] --> Step2["2. Add CSS (src/components/.../MyComponent.css)"]
    Step2 --> Step3["3. Export in Folder Barrel (index.ts)"]
    Step3 --> Step4["4. Export in Root Package (src/index.ts)"]
    Step4 --> Step5["5. Build & Verify (npm run build)"]
```

1. Pick the category under `src/components/`: `common/`, `layout/`, `content/`, `charts/`, or `admin/`.
2. Style with canonical `--eg-*` CSS custom properties from [`src/tokens/tokens.css`](../src/tokens/tokens.css) (never hardcode theme-specific colors without `--eg-*` tokens).
3. Include full JSDoc (`@param`, `@returns`, `@example`) on every exported symbol and clean up event listeners/observers in `useEffect`.
4. Re-export from the folder `index.ts` and [`src/components/index.ts`](../src/components/index.ts).

---

## 🪝 3. Adding Hooks & Services

- **Hooks (`src/hooks/`):** Export from [`src/hooks/index.ts`](../src/hooks/index.ts). Ensure timers, listeners, and observers clean up on unmount.
- **Services (`src/services/`):** Export from [`src/services/index.ts`](../src/services/index.ts). Keep services domain-agnostic using dynamic registration methods (e.g. `DataCache.registerAppSlugs()`).
- **Documentation Sync:** Add or update chapters in [`docs/complete-guide/`](./complete-guide/README.md) and run `python3 automation-scripts/sync_docs_data.py` so the online `DocsViewer` stays current.

---

## 🚀 4. Build, Audits & Verification Commands

Run all commands from inside `eg-web-core/`:

```bash
# 1. Sync Markdown guides into src/dev/docsData.ts for online DocsViewer
python3 automation-scripts/sync_docs_data.py

# 2. Run automated integrity checks (exports, markdown links, tokens, security, TypeScript build, unit tests)
python3 automation-scripts/run_all_checks.py

# 3. Run unit tests standalone
npm test

# 3. Build library bundle (ESM, CJS, .d.ts, CSS -> dist/)
npm run build

# 4. Build interactive showcase & docs portal (dist-site/)
npm run build:site
```

---

## 🏷️ 5. Versioning & Release Workflow

`eg-web-core` follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

```mermaid
flowchart TD
    ChangeType{"Type of Library Change"}
    ChangeType -- "Bug fix, styling fix, doc tweak" --> Patch["Increment PATCH (e.g. 1.2.0 to 1.2.1)"]
    ChangeType -- "New component, hook, or additive prop" --> Minor["Increment MINOR (e.g. 1.1.0 to 1.2.0)"]
    ChangeType -- "Breaking API change" --> Major["Increment MAJOR (e.g. 1.2.0 to 2.0.0)"]

    Patch --> Step1["1. Update version in package.json"]
    Minor --> Step1
    Major --> Step1

    Step1 --> Step2["2. Run python3 automation-scripts/run_all_checks.py"]
    Step2 --> Step3["3. Run npm run build and npm run build:site"]
    Step3 --> Step4["4. Tag and publish release"]
```
