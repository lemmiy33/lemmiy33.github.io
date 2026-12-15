<div align="center">

# Alim Nasrudin — AI & Cloud Systems Builder | QA & AI Testing | Full-Stack Developer

Building practical AI pipelines, real-time telemetry dashboards, and resilient systems from Kuching, Sarawak — uniting Python/TypeScript engineering with field-tested operational discipline in environmental compliance and film DIT data integrity.

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-lemmiy33.github.io-0f172a?style=for-the-badge&logo=githubpages&logoColor=white)](https://lemmiy33.github.io/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-lemmiy-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lemmiy)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x%2F7.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)

</div>

---

## Key Features & Case Studies

This portfolio is a **100% static, multi-page Vite + TypeScript web application** with zero runtime API keys or backend dependencies. Core catalog filtering, slug routing, and inquiry validation live in [`src/portfolio-logic.ts`](src/portfolio-logic.ts) with unit tests in [`src/portfolio-logic.test.ts`](src/portfolio-logic.test.ts).

- **Multi-Track Project Filtering (`work.html` & `src/portfolio-logic.ts`):** Filter 7 documented engagements across `All`, `Full-Stack & AI`, `DIT & Systems`, `Environmental`, and `SIA`.
- **Interactive Case-Study Deep Dives (`case-study.html?project=<slug>`):**
  - **repAIr (`repair`):** 48-hour hydraulic excavator failure prediction (`0.951 PR-AUC`) combining LightGBM, 1D-CNN cycle checks, SHAP explainability, LangGraph + Chroma RAG, and ESP32/Wokwi MQTT telemetry.
  - **Akustika Mission Control (`akustika-mission-control`):** Real-time dashboard mirroring Claude Code and Antigravity CLI sessions via Express, SSE, `xterm.js` + `node-pty`, secret redaction, and Playwright E2E tests.
  - **PropGuard MT5 (`propguard-mt5`):** Local MetaTrader 5 trading terminal and automated drawdown risk guardian built with Python 3.12, FastAPI, WebSockets, React 18, and Lightweight Charts with simulator fallback.
  - **AI & Cloud Pipelines (`ai-cloud-pipelines`):** MongoDB Atlas Vector Search configuration, MD5/xxHash checksum offload pipelines, and Web3 audit hygiene.
  - **Film Production & DIT (`film-production-dit`):** On-set checksum verification, redundant multi-drive backups, and broadcast gear logistics.
  - **Environmental Compliance (`environmental-monitoring`):** JPS ISMP Sarikei–Limbang coastal baseline, EMP audits, and mining EMR monitoring.
  - **Socioeconomic & SIA (`socioeconomic-sia-surveys`):** Bukit Assek Redevelopment SIA, Kampung Dato Resettlement Census, and Labuan–Sabah Bridge Study.
- **Dedicated Editorial Pages:** Practice & operations overview (`practice.html`), full stack & systems breakdown (`materials.html`), background & credentials (`about.html`), and validated inquiry brief form (`inquiries.html`).

---

## Tech Stack & Architecture

| Layer | Technology / File | Purpose |
| :--- | :--- | :--- |
| **Build & Bundler** | Vite (`vite.config.ts`) | Multi-page HTML discovery, SVG/image asset hashing, static `dist/` output |
| **Application Logic** | TypeScript (`src/portfolio-logic.ts`) | Category filtering, slug resolution, email & brief validation |
| **Pages & Views** | `index.html`, `work.html`, `case-study.html`, `about.html`, `practice.html`, `materials.html`, `inquiries.html` | Multi-page portfolio routes with responsive layouts |
| **Visual Assets** | `src/assets/images/` (`.jpg`, `.svg`) | Custom technical architecture plates (`repAIr`, `PropGuard`, `Credentials`) & field photography |
| **Tests** | `src/portfolio-logic.test.ts` | Automated unit tests for filtering, counts, slug fallback, and validation |
| **CI/CD** | GitHub Actions (`.github/workflows/deploy.yml`) | Builds `dist/` on push to `main` and deploys to GitHub Pages |

---

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages build & deploy workflow
├── public/
│   ├── Alim_Nasrudin_CV.pdf    # Downloadable CV PDF
│   └── avatar.png              # Profile image asset
├── src/
│   ├── assets/
│   │   └── images/             # Case-study photography & SVG architecture plates
│   ├── portfolio-logic.ts      # Project catalog, category filters & form validation
│   └── portfolio-logic.test.ts # Unit tests for portfolio logic
├── index.html                  # Landing page
├── work.html                   # Selected work & category filter view
├── case-study.html             # Dynamic project case-study view (?project=...)
├── practice.html               # Field operations & engineering practice
├── materials.html              # Tech stack, tools & systems inventory
├── about.html                  # Background, credentials & certifications
├── inquiries.html              # Contact & project brief validation
├── package.json                # Scripts & dependencies
├── tsconfig.json               # TypeScript compiler configuration
└── vite.config.ts              # Multi-page Vite build & asset sync config
```

---

## Local Development & Deployment

**Prerequisites:** Node.js 20+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:3000)
npm run dev

# 3. Typecheck
npm run lint

# 4. Build static production bundle into dist/
npm run build

# 5. Preview the production build locally
npm run preview
```

### GitHub Pages Deployment
Pushing to `main` automatically triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs `npm ci`, `npm run build`, and publishes `./dist` to **`https://lemmiy33.github.io/`**.
