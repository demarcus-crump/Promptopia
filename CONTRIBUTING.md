# Contributing to Promptopia

This is a proof-of-concept project. Contributions are welcome via pull requests.

## Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Test locally with `npm run dev`
5. Commit with descriptive messages
6. Push and open a PR

## Code Style

- TypeScript for all new code
- Use existing patterns in the codebase
- Inline styles preferred over Tailwind classes
- Component files in `src/components/`

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/promptopia.git
cd promptopia

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Add your GROQ_API_KEY

# Run dev server
npm run dev
```

## Areas for Contribution

- Bug fixes
- UI/UX improvements
- Additional prompt templates (`src/lib/promptTemplates.ts`)
- Documentation improvements
