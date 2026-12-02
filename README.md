# Blog App

A pnpm monorepo with Express backend and React frontend.

## Structure

```
my-app/
├── apps/
│   ├── backend/     # Express 5 + TypeScript API
│   └── frontend/    # React 19 + Vite + React Compiler
└── packages/
    └── shared/      # Shared types/utils (empty)
```

## Quick Start

```bash
# Install dependencies
pnpm install

# Run both dev servers
pnpm dev

# Build all packages
pnpm build
```

## Backend (apps/backend)

- **Stack**: Express 5, TypeScript, tsx (dev), tsx watch mode
- **Port**: 8080
- **Endpoints**:
  - `GET /` — "Hello World!"
  - `GET /todos` — Returns 3 sample todos

```bash
cd apps/backend
pnpm dev   # tsx watch src/index.ts
pnpm build # tsc
pnpm start # node dist/index.js
```

## Frontend (apps/frontend)

- **Stack**: React 19, TypeScript, Vite, React Compiler, Oxlint
- **Dev server**: `pnpm dev` (Vite)
- **Build**: `pnpm build` (tsc + vite build)
- **Lint**: `pnpm lint` (oxlint)

## Shared Package (packages/shared)

Currently empty — add shared TypeScript types, utilities, or constants here.

```bash
cd packages/shared
# Add package.json exports, then import via @my-app/shared
```

## Scripts (root)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Run all workspaces in dev mode |
| `pnpm build` | Build all workspaces |
| `pnpm -r <script>` | Run script in all workspaces |

## Requirements

- Node.js 20+
- pnpm 10+

---

## Softsasi Enterprise AI Suite (`0.8B` → `24B`) & Ecosystem

Part of **[Softsasi](https://www.softsasi.com)** — *Bangladesh's #1 Open-Weight LLM & Enterprise AI Development Company*.

- **Unified AI Suite:** [Softsasi/-Softsasi-AI-Suite](https://github.com/Softsasi/-Softsasi-AI-Suite) (`Store-1-Search` 0.8B · `Neural-1-Verify` 1.5B · `Insight-1-ERP` 4B · `Commerce-1-Order` 8B · `Kanban-1-Planner` 14B · `Store-1-Publisher` 24B)
- **Hugging Face:** [huggingface.co/Softsasi](https://huggingface.co/Softsasi) ([Collection](https://huggingface.co/collections/Softsasi/softsasi-enterprise-ai-suite-6b0b8c6cff9a86755a727c4c))
- **Kaggle:** [kaggle.com/shakilanowersamrat](https://www.kaggle.com/shakilanowersamrat) ([Collection](https://www.kaggle.com/work/collections/19710065))
- **Ollama:** [ollama.com/Softsasi](https://ollama.com/Softsasi)
- **Website & Sitemap:** [softsasi.com](https://www.softsasi.com) · [softsasi.com/sitemap](https://www.softsasi.com/sitemap)
- **Social:** [LinkedIn](https://linkedin.com/company/softsasi) · [YouTube](https://www.youtube.com/@softsasillc) · [X](https://x.com/Softsasillc) · [Facebook](https://www.facebook.com/softsasi)
