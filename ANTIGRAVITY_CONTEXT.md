# ANTIGRAVITY_CONTEXT.md
# Compose — Full Project Context

> This file contains the complete project context for the Compose AI website builder.
> Load this file at the start of any new session to restore full project understanding.

---

## 1. Project Overview

**Project Name:** Compose
**Type:** AI-Powered Website Builder
**Goal:** Allow users to describe a website in plain text and have the AI generate a fully structured, rendered website — without ever writing HTML.

The AI generates structured **JSON** that is fed into a **component rendering system**, which maps each JSON block to a real React component. The user sees a live preview instantly.

---

## 2. Tech Stack

| Layer      | Technology                    |
|------------|-------------------------------|
| Framework  | Next.js (App Router)          |
| Language   | TypeScript (no JavaScript)    |
| Styling    | Tailwind CSS only             |
| Components | React functional components   |
| State      | React `useState` (client-side)|
| Backend    | None (intentionally)          |
| Database   | None (intentionally)          |
| Auth       | None (intentionally)          |
| AI         | Mock only (real AI: pending)  |

---

## 3. Core Concept

```
Landing Page → Prompt Input → Generate → Full Preview Mode → Renderer → UI
```

Internal rendering pipeline:
```
User Prompt → Mock AI → JSON (PageSchema) → ComponentRenderer → React Components → Live UI
```

- **AI must NEVER generate HTML** — only structured JSON.
- JSON schema describes sections (hero, features, cards, testimonials, contact).
- `ComponentRenderer` reads the JSON and maps each `type` to a React component via `componentRegistry`.
- Components receive `props` from the JSON and render themselves.
- After generation, the UI switches to **full-screen Preview Mode** — no sidebar, no dashboard chrome.

---

## 3a. User Flow

1. User lands on **`/`** (landing page)
2. Enters a plain-text prompt describing their website
3. Clicks **"Generate Website"**
4. Browser navigates to **`/dashboard/generate?prompt=<encoded>`**
5. Generate page mounts, reads `?prompt` from URL via `useSearchParams`
6. Pre-fills the textarea and **auto-triggers generation**
7. After 800–1200ms simulated delay, `PageSchema` is produced
8. UI switches to **full-screen Preview Mode** instantly

---

## 3b. Preview Mode

Preview Mode is a distinct UI state activated after generation completes.

**What changes:**
- Sidebar → hidden
- Dashboard Header → hidden
- `ComponentRenderer` → renders full-width with no layout constraints
- A **floating top bar** appears (`fixed`, `z-50`) with:
  - **Back** button — returns to editor/dashboard layout
  - **"Preview"** label — centre label
  - **Edit** button — placeholder (disabled, pending implementation)

**State that controls it:**
```ts
const [isPreview, setIsPreview] = useState<boolean>(false);
// set to true inside triggerGenerate() after schema is ready
// reset to false by handleBack()
```

**Render logic:**
```ts
if (isPreview && output !== null) { return <PreviewLayout />; }
return <DashboardLayout />; // unchanged editor view
```

---

## 4. Design System

### Colors

| Token         | Value     | Usage                   |
|---------------|-----------|-------------------------|
| background    | `#0B0F19` | Main page background    |
| sidebar       | `#111827` | Sidebar background      |
| card          | `#1F2937` | Card / section bg       |
| border        | `#374151` | Borders, dividers       |
| primary       | `#6366F1` | Buttons, highlights     |
| textPrimary   | `#F9FAFB` | Main text               |
| textSecondary | `#9CA3AF` | Subtitles, descriptions |

### Spacing

| Size   | Value |
|--------|-------|
| small  | 8px   |
| medium | 16px  |
| large  | 24px  |

### Border Radius

| Size   | Value |
|--------|-------|
| small  | 8px   |
| medium | 12px  |

### UI Style

- **Dark theme only** — no light mode
- Minimal, clean SaaS aesthetic
- No unnecessary decorations or animations

---

## 5. Current Progress

| Feature                        | Status              |
|--------------------------------|---------------------|
| Dashboard UI                   | ✅ Complete          |
| Compose (Generator Page)       | ✅ Complete          |
| `types/schema.ts`              | ✅ Complete          |
| `lib/componentRegistry`        | ✅ Complete          |
| `lib/ComponentRenderer`        | ✅ Complete          |
| `HeroSection`                  | ✅ Complete          |
| `FeaturesSection`              | ✅ Complete          |
| `CardsSection`                 | ✅ Complete          |
| `TestimonialsSection`          | ✅ Complete          |
| `ContactSection`               | ✅ Complete          |
| Mock AI Integration            | ✅ Complete          |
| Loading State (UX)             | ✅ Complete          |
| Component Prop Safety          | ✅ Complete          |
| Landing Page (`/`)             | ✅ Complete          |
| Prompt → URL navigation        | ✅ Complete          |
| Auto-generation on page load   | ✅ Complete          |
| Full-screen Preview Mode       | ✅ Complete          |
| Floating Preview Bar           | ✅ Complete          |
| Editor Mode (inline editing)   | ❌ Pending           |
| Section controls (add/remove)  | ❌ Pending           |
| Drag and drop reorder          | ❌ Pending           |
| Real AI Integration            | ❌ Pending           |
| Backend / DB / Auth            | ❌ Not planned yet   |

---

## 6. Current Phase

**Phase: Product Flow & UX Completion** (landing → generate → preview)

Completed in this phase:
- ✅ Landing page as the real entry point
- ✅ Prompt passed via URL query param (`?prompt=`)
- ✅ Auto-generation on page mount using `useSearchParams`
- ✅ Full-screen Preview Mode with floating control bar
- ✅ Back navigation from preview to editor

Previous phase (completed):
- ✅ Loading states, disabled states, smooth interactions
- ✅ All components handle missing/partial props without crashing

---

## 7. Important Rules

1. **Never generate HTML** — AI output must always be structured JSON (`PageSchema`)
2. **TypeScript only** — no `.js` files; all props must be typed
3. **Tailwind CSS only** — no inline styles, no external CSS files
4. **Next.js App Router only** — no Pages Router patterns
5. **Functional React components only** — no class components
6. **No extra libraries** unless explicitly requested
7. **Keep components reusable** — accept props, no hardcoded content
8. **Avoid `any` type** — use proper TypeScript interfaces
9. **No animations** unless explicitly asked
10. **Do not modify architecture** without explicit instruction

---

## 8. Folder Structure

```
/src
├── app/
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Landing page — prompt input + navigate to /dashboard/generate
│   ├── globals.css                   # Global styles (minimal)
│   └── dashboard/
│       ├── page.tsx                  # Dashboard page
│       └── generate/
│           └── page.tsx              # Compose / Generator page
│
├── components/
│   ├── dashboard/
│   │   ├── Sidebar.tsx               # Left navigation sidebar
│   │   ├── Header.tsx                # Top header bar
│   │   ├── ProjectCard.tsx           # Card for each project
│   │   └── EmptyState.tsx            # Empty state UI
│   └── ui/
│       ├── HeroSection.tsx           # Hero / banner section
│       ├── FeaturesSection.tsx       # Features grid
│       ├── CardsSection.tsx          # Icon cards grid
│       ├── TestimonialsSection.tsx   # Testimonial cards
│       └── ContactSection.tsx        # Contact / email section
│
├── lib/
│   ├── componentRegistry.ts          # Maps type string → React component
│   └── ComponentRenderer.tsx         # Iterates JSON sections → renders components
│
└── types/
    └── schema.ts                     # TypeScript interfaces for PageSchema
```

---

## 9. Key File Summaries

### `src/types/schema.ts`
Defines all TypeScript interfaces:
- `HeroProps`, `FeaturesProps`, `CardsProps`, `TestimonialsProps`, `ContactProps`
- `SectionProps` (union of all prop types)
- `Section` — `{ type: string; props: SectionProps }`
- `PageSchema` — `{ sections: Section[] }`

### `src/lib/componentRegistry.ts`
Maps string type identifiers to React components:
```ts
{ hero, features, cards, testimonials, contact } → ComponentType<SectionProps>
```

### `src/lib/ComponentRenderer.tsx`
Iterates `schema.sections`, looks up each type in the registry, and renders the component with its `props`. Skips unknown types silently.

### `src/app/page.tsx`
- Landing page — the real product entry point
- `prompt` state controlled via textarea
- On submit: `router.push('/dashboard/generate?prompt=<encoded>')`
- `Ctrl/Cmd + Enter` keyboard shortcut triggers navigation

### `src/app/dashboard/generate/page.tsx`
- Holds `prompt`, `output` (PageSchema | null), `isLoading`, `isPreview` state
- On mount: reads `?prompt` from URL via `useSearchParams`, pre-fills textarea, auto-triggers generation
- `triggerGenerate(value)` — shared generation logic (used by both auto-trigger and manual button)
- `handleGenerate()` — manual re-generate from editor
- `handleBack()` — resets `isPreview` to `false`, returns to editor layout
- When `isPreview && output !== null`: renders full-screen Preview Mode
- Otherwise: renders dashboard layout (sidebar + header + editor)
- Wrapped in `<Suspense>` to satisfy `useSearchParams` App Router requirement

---

## 10. Next Steps

### Completed ✅
- [x] `isLoading` state with simulated delay (800–1200ms)
- [x] Harden all components with safe prop defaults and empty-array guards
- [x] Landing page at `/` with prompt input
- [x] Prompt passed via URL query param to `/dashboard/generate`
- [x] Auto-generation on page mount
- [x] Full-screen Preview Mode with floating bar
- [x] Back button to return to editor

### Next: Editor & Interaction Layer
- [ ] **Editor Mode** — click any section in preview to edit its props inline
- [ ] **Section controls** — add, remove, and reorder sections
- [ ] **Drag and drop** — reorder sections via drag handles
- [ ] **Edit button** in floating bar — activate editor mode (currently placeholder)

### Then: Real AI Integration
- [ ] Create `/api/generate` Route Handler in Next.js
- [ ] Integrate real AI API (e.g. Gemini or OpenAI)
- [ ] Replace `generateMockSchema` with real API call
- [ ] Stream response or show progress during generation
- [ ] Add error handling and retry logic for failed AI calls

### Future (not planned yet)
- [ ] Project save/load (requires backend + database)
- [ ] Authentication (requires auth solution)
- [ ] Export to code / deploy
- [ ] More section types (navbar, footer, pricing, FAQ, etc.)
- [ ] Multi-page website support

---

*Last updated: 2026-04-13 | Phase: Product Flow & UX Completion*
