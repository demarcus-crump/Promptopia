# Promptopia

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](CONTRIBUTING.md)
[![Status](https://img.shields.io/badge/Status-POC-orange?style=for-the-badge)](https://github.com/demarcus-crump/Promptopia)

> 🚀 **Status:** Proof of Concept | ⚠️ Not production-ready

AI-powered prompt enhancement platform with a visual node-based interface. Transform basic prompts into refined, context-rich prompts using a multi-agent orchestration system.

![Hero Screenshot](public/screenshots/hero.png)

---

## 🎯 Problem Statement

**Problem:** Writing effective AI prompts is hard. Most users write vague, underspecified prompts that lead to mediocre AI outputs. They don't know what context to include, how to structure requests, or how to avoid ambiguity.

**Solution:** Promptopia uses a 3-agent pipeline to analyze, critique, and refine prompts—with human-in-the-loop clarification when ambiguity is detected. Users see the entire enhancement process visualized as a node-based workflow.

**Current Stage:** MVP demonstrating core enhancement flow; authentication and persistence planned for Phase 2.

---

## 👤 Use Cases

### Target Use Cases
- **Content creators & writers:** Transform simple ideas into detailed, structured prompts for blog posts, social media, or creative writing
- **Developers learning prompt engineering:** See how prompts can be improved with proper context and structure
- **Anyone frustrated with AI outputs:** Get better results from ChatGPT, Claude, etc. by using enhanced prompts

### Potential Future Use Cases (Post-MVP)
- **Teams sharing prompt templates:** Collaborative library across an organization
- **API integration:** Use Promptopia as a prompt pre-processor before other AI tools

### Edge Cases / Where This Doesn't Work Well
- **Highly technical prompts** — The general-purpose Refiner may not understand domain-specific jargon
- **Non-English prompts** — Not tested with other languages
- **Very long prompts (1000+ words)** — Token limits may truncate output

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Visual node-based prompt canvas | ✅ Complete |
| 3-agent pipeline (Router → Critic → Refiner) | ✅ Complete |
| Real-time AI processing (Groq API) | ✅ Complete |
| Human-in-the-loop clarification (5 types) | ✅ Complete |
| Prompt Library (20 templates, 5 categories) | ✅ Complete |
| Enhancement settings sidebar | ✅ Complete |
| XP & gamification system | ✅ Complete |
| Sound effects & micro-interactions | ✅ Complete |
| User authentication | ❌ Not implemented |
| Database persistence | ❌ localStorage only |

![Canvas Screenshot](public/screenshots/canvas.png)

---

## 🛠️ Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS + Inline styles
- **Canvas:** React Flow (@xyflow/react) ![React Flow](https://img.shields.io/badge/React%20Flow-12.10-FF0072?logo=react&logoColor=white)
- **Animations:** Framer Motion ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12.0-0055FF?logo=framer&logoColor=white)
- **State Management:** Zustand ![Zustand](https://img.shields.io/badge/Zustand-5.0-443E38?logo=react&logoColor=white)
- **3D Graphics:** Three.js + React Three Fiber ![Three.js](https://img.shields.io/badge/Three.js-181-000000?logo=three.js&logoColor=white)
- **AI:** Groq API (llama-3.3-70b-versatile) ![Groq](https://img.shields.io/badge/Groq-API-F55036?logo=ai&logoColor=white)
- **Icons:** Lucide React ![Lucide](https://img.shields.io/badge/Lucide-React-F56565?logo=lucide&logoColor=white)

---

## 💡 Why I Built This

I saw a problem: people write vague prompts and get mediocre AI outputs.

This project explores a solution: a visual, multi-agent system that helps users refine their prompts before sending them to AI.

Built through research, iteration, and AI-assisted development.

---

## 📊 Success Metrics & Results

| Metric | Target | Current |
|--------|--------|---------|
| Enhancement time | < 10 seconds | ✅ 3-5 seconds |
| User can understand flow | Visual feedback | ✅ Node animations |
| Clarification options | 5 distinct types | ✅ Complete |
| Template coverage | 5 categories | ✅ 20 templates |

### Design Decisions

1. **Visual feedback** — Node-based UI shows each agent's processing step in real-time
2. **Human-in-the-loop** — Clarification panel allows users to resolve ambiguity before final enhancement
3. **Speed priority** — Chose Groq API for fast inference (3-5s vs 10-15s with other providers)

---

## 🚀 Quick Start

See [DEMO.md](DEMO.md) for detailed walkthrough.

### Prerequisites
- Node.js 18+
- Groq API key ([Get one free](https://console.groq.com))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/promptopia.git
cd promptopia

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your GROQ_API_KEY

# Run development server
npm run dev
```

Open the URL shown in your terminal (usually http://localhost:3000).

---

## 📁 Project Structure

```
promptopia/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── page.tsx         # Landing page
│   │   ├── canvas/          # Main prompt enhancement canvas
│   │   ├── settings/        # API key & preferences
│   │   └── api/enhance/     # AI enhancement endpoint
│   ├── components/
│   │   ├── nodes/           # React Flow node components
│   │   ├── ClarificationPanel.tsx
│   │   ├── PromptLibrary.tsx
│   │   ├── Sidebar.tsx
│   │   └── XPSystem.tsx
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utilities & templates
├── public/screenshots/      # App screenshots
├── DEMO.md                  # Demo walkthrough
├── KNOWN_ISSUES.md          # Limitations & known bugs
└── LICENSE                  # MIT License
```

---

## 🔧 Configuration

Create a `.env.local` file with:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> ⚠️ **Security:** Never commit API keys. The `.gitignore` is configured to exclude `.env*` files.

---

## 🗺️ Roadmap & Feature Prioritization

### Phase 1 — MVP (Complete ✅)
- **Must Have:** Visual canvas, 3-agent pipeline, AI integration
- **Must Have:** Basic clarification flow
- **Should Have:** Prompt library, enhancement settings
- **Could Have:** XP system, sound effects

### Phase 2 — Persistence (Planned 🔄)
- **Must Have:** User authentication (NextAuth)
- **Must Have:** Database persistence (Supabase)
- **Should Have:** Prompt history & favorites
- **Could Have:** Sharing enhanced prompts

### Phase 3 — Scale (Future 📋)
- **Could Have:** Multiple AI providers (OpenAI, Anthropic)
- **Could Have:** Team collaboration
- **Won't Have (Intentional):** Mobile app (web-first), self-hosting

---

## ⚠️ Known Limitations

See [KNOWN_ISSUES.md](KNOWN_ISSUES.md) for full details.

Key limitations:
- No user accounts (single-user only)
- localStorage only (data lost on browser clear)
- Desktop-optimized (mobile not fully tested)

---

## 🤝 Contributing

This is a proof-of-concept project. Contributions welcome for:
- Bug fixes
- UI/UX improvements
- Additional prompt templates
- Documentation improvements

---

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- Inspired by node-based interfaces like Figma, Miro, and ComfyUI
- Powered by [Groq](https://groq.com) for fast AI inference
