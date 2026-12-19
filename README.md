# The AI-Native Startup — From Curiosity to Company
### Interactive Living Book & Startup Operating System

**Author:** Satya Gunampalli  
**Core Message:** *Be curious. Take responsibility. Build something useful. Learn from the result. Keep improving.*

---

## Overview

This web application transforms *The AI-Native Startup — From Curiosity to Company* (Preface, Chapters 1–16, 83 diagrams, 16 Master Prompts, FlowPilot AI case study, and Conclusion) into a **living startup operating system** built around the continuous learning loop:

> **Learn → Explore → Create → Validate → Act → Reflect → Improve**

### Key Capabilities

- **Public Living Book Experience (10 Sections):** Home, About the Book, About Satya Gunampalli, Explore All 16 Chapters, Personalized Founder Journey (10 target audience pathways), Interactive Startup Toolkit (55 templates across 12 categories), AI Agent Prompt Library (16 verbatim Master Prompts with workspace auto-fill), Startup Simulator (11 levers, Downside/Base/Upside scenarios, SVG chart & 5 trade-off challenges), 90-Day Startup Execution Challenge, and Founder Resources & Accountability.
- **16 Interactive Chapter Workshops:** Every chapter includes all 10 elements (Key Concept, Why It Matters, Visual Framework + authentic book diagrams, FlowPilot AI fictional example, live interactive workshop connected to the workspace, templates, verbatim Master Prompt + Critical Review, real-world actions, stage-exit evidence, and reflection journal).
- **Connected 16-Module Startup Workspace:** Startup Health Dashboard (13 transparent indicators + Personalized Action Center), My Startup, My Founder Profile, My Ideas, My Co-Founders, My Team, Customer Discoveries, Product Roadmap & PMF Dashboard, AI Agent Registry, Experiments, Sales Pipeline, Distribution Strategy, Financial Models & Zero-to-$100M Roadmap, Risks & Decisions, My 90-Day Plan, and Weekly Reviews & Three Interconnected Improvement Flywheels.
- **Complete FlowPilot AI Fictional Demonstration:** Pre-populated with Maya (CEO), Arjun (CTO), and Lena (CPO) using authentic figures and realistic setbacks from the book — clearly labeled fictional throughout, with instant switching to an isolated Private Local Workspace.
- **Transparent Local AI Founder Chief of Staff:** Deterministic rule-based advisor inspecting live workspace state locally in-browser without transmitting private startup data to external servers.

---

## Local Development, Testing & Build

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run automated Vitest unit & integration test suite
npm run test

# Type-check and create production build
npm run build

# Preview production bundle locally
npm run preview
```

---

## Author Maintenance Guide (Updating Content & Extending the Platform)

All structured content is modularized in TypeScript so the author can evolve the living book cleanly without modifying UI layout code:

1. **Update or Expand Chapters (`src/data/chaptersPart1.ts`, `src/data/chaptersPart2.ts`, `src/data/chapters.ts`):**
   - Edit `keyConcept`, `whyItMatters`, `practicalExample`, `masterPrompt`, `criticalReviewPrompt`, `founderActions`, `evidenceRequired`, or `reflectionQuestions` directly.
   - Add or replace chapter diagrams by placing PNG/SVG files in `public/diagrams/` and referencing them in each chapter's `diagrams` array.
2. **Add New Startup Templates (`src/data/templates.ts`):**
   - Append a new `StartupTemplate` object to `STARTUP_TEMPLATES` specifying `id`, `category`, `chapterRef`, `purpose`, `instructions`, `fields`, `fictionalExample`, `aiPrompt`, `qualityCriteria`, and `nextActions`.
   - Markdown (`.md`), CSV (`.csv`), JSON (`.json`), Printable PDF, and workspace persistence work automatically for every new template.
3. **Improve or Add AI Agent Templates (`src/data/workspaces.ts`):**
   - Update `DEFAULT_AGENT_TEMPLATES` to refine preconfigured Research, Product, Engineering, Marketing, Sales, Customer Success, and Operations agent work contracts.
4. **Add New Interactive Chapter Workshops (`src/components/ChapterWorkshopsA.tsx`, `ChapterWorkshopsB.tsx`, `ChapterWorkshopRouter.tsx`):**
   - Build a component consuming `useWorkspace()` and wire it into `ChapterWorkshopRouter.tsx`.
5. **Update FlowPilot Demo Data (`src/data/workspaces.ts`):**
   - Edit `createFlowPilotDemoWorkspace()` to adjust fictional running-example records while keeping `meta.isDemo = true`.

---

## Architecture & Privacy Principles

- **Stack:** React 19 + TypeScript (strict) + Vite + Vanilla CSS (light/dark tokens + print stylesheet) + Lucide React + Vitest.
- **Data Isolation & Security:** Workspaces are isolated locally in `localStorage` per workspace ID, with JSON export/import for user-owned backups. No API keys are embedded in frontend code, and no private startup data is transmitted externally.
- **Full PRD & System Architecture:** See [`docs/PRD_AND_ARCHITECTURE.md`](docs/PRD_AND_ARCHITECTURE.md).
