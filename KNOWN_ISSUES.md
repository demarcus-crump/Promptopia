# Known Issues & Limitations

This document tracks known issues and intentional limitations in Promptopia.

## Current Limitations (Design Constraints)

### Authentication & Persistence
- **No user accounts** — Single-user experience only
- **localStorage only** — All data stored in browser, lost on clear/device change
- **No sharing** — Cannot share enhanced prompts with others

### API & Performance
- **Rate limiting not implemented** — Relies entirely on Groq API limits
- **Single AI provider** — Currently only supports Groq (llama-3.3-70b)
- **No caching** — Each enhancement makes a fresh API call

### UI/UX
- **Desktop-optimized** — Mobile experience not fully tested
- **No dark/light mode toggle** — Dark mode only
- **Node resizer limited** — Double-click to expand works better than dragging

### AI Behavior
- **Clarification panel triggers** — Semi-random, not intelligently driven by AI
- **No prompt validation** — Accepts any input, even empty prompts technically possible
- **English only** — Not tested with other languages

## What We're Fixing

- [ ] Better mobile responsiveness
- [ ] Smarter clarification triggers based on actual ambiguity detection
- [ ] Prompt history persistence

## Intentionally Out of Scope (For Now)

- **Mobile app** — Web-first approach
- **Self-hosting** — Would require significant infrastructure changes
- **Real-time collaboration** — Would need WebSocket implementation
- **Enterprise features** — SSO, audit logs, compliance
