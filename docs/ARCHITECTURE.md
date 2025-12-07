# Architecture

This document explains how Promptopia's components work together.

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (Next.js)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐    │
│  │  Landing     │     │   Canvas     │     │  Settings    │    │
│  │  Page        │────▶│   Page       │────▶│  Page        │    │
│  └──────────────┘     └──────────────┘     └──────────────┘    │
│                              │                                   │
│                              ▼                                   │
│                    ┌──────────────────┐                         │
│                    │   React Flow     │                         │
│                    │   Canvas         │                         │
│                    │   ┌────────────┐ │                         │
│                    │   │ Seed Node  │ │                         │
│                    │   │ Agent Nodes│ │                         │
│                    │   │ Output Node│ │                         │
│                    │   └────────────┘ │                         │
│                    └──────────────────┘                         │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                     API Route (/api/enhance)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐        │
│   │   Router    │───▶│   Critic    │───▶│   Refiner   │        │
│   │   Agent     │    │   Agent     │    │   Agent     │        │
│   └─────────────┘    └─────────────┘    └─────────────┘        │
│         │                   │                  │                │
│         └───────────────────┴──────────────────┘                │
│                             │                                    │
└─────────────────────────────┼────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Groq API (LLM)                              │
│                   llama-3.3-70b-versatile                        │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Input
- User enters prompt in **Seed Node**
- Clicks **Enhance** button
- Frontend calls `/api/enhance` with prompt text

### 2. Agent Pipeline
The API processes the prompt through 3 agents sequentially:

| Agent | Purpose | Output |
|-------|---------|--------|
| **Router** | Classifies intent & topic | `{intent, topic, complexity}` |
| **Critic** | Detects ambiguity | `{needsClarification, confidence, suggestions}` |
| **Refiner** | Generates enhanced prompt | `{enhancedPrompt, improvements}` |

### 3. Human-in-the-Loop (Optional)
If **Critic** detects ambiguity (`needsClarification: true`):
- Frontend shows **Clarification Panel**
- User selects option or provides input
- API resumes with clarified context

### 4. Output
- Enhanced prompt displayed in **Output Node**
- User can copy, compare, or iterate

---

## Key Components

### Frontend Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `SeedNode` | `src/components/nodes/` | User input for original prompt |
| `AgentNode` | `src/components/nodes/` | Displays agent processing status |
| `OutputNode` | `src/components/nodes/` | Shows enhanced prompt result |
| `ClarificationPanel` | `src/components/` | HITL clarification modal |
| `PromptLibrary` | `src/components/` | Template selection slide-out |
| `Sidebar` | `src/components/` | Enhancement settings controls |

### API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/enhance` | POST | Main enhancement pipeline |

### Hooks

| Hook | Purpose |
|------|---------|
| `useSoundEffects` | Audio feedback for interactions |
| `useXP` | Gamification state management |
| `useEnhancementSettings` | Sidebar settings persistence |

---

## State Management

- **React useState/useEffect** — Component-level state
- **localStorage** — Persistence for settings, XP, API keys
- **No global state library** — Kept simple for POC

---

## Design Decisions

### Why React Flow?
- Provides node-based canvas out of the box
- Handles connections, zooming, panning
- Extensible with custom nodes

### Why Groq API?
- Fastest inference for LLMs (3-5 seconds)
- Free tier available for development
- Simple API similar to OpenAI

### Why Inline Styles?
- Tailwind classes had rendering issues in React Flow nodes
- Inline styles guarantee consistent rendering
- Easier to debug and modify

### Why 3 Agents?
- **Router** — Prevents one-size-fits-all prompts
- **Critic** — Catches ambiguity before refinement
- **Refiner** — Focused solely on enhancement quality
