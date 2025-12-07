# How to Try the Demo

## Option 1: Run Locally (5 minutes)

### Prerequisites
- Node.js 18 or higher
- A Groq API key ([Get one free here](https://console.groq.com))

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/promptopia.git
cd promptopia

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env.local

# 4. Add your API key
# Edit .env.local and set: GROQ_API_KEY=your_key_here

# 5. Start the dev server
npm run dev

# 6. Open the URL shown in terminal (usually http://localhost:3000)
```

---

## What to Try

### 1. Landing Page Experience
- Visit the homepage URL shown in your terminal
- Scroll to see the animated sections and features
- Click "Start Enhancing" to enter the canvas

### 2. Basic Enhancement Flow
1. In the **Seed Prompt** node, enter a simple prompt:
   ```
   Write a blog post about AI
   ```
2. Click **Enhance**
3. Watch the agents process:
   - 🟡 **Router Agent** — Classifies intent & topic
   - 🟣 **Critic Agent** — Detects ambiguity (may show clarification)
   - 🟢 **Refiner Agent** — Generates enhanced prompt
4. View the **Enhanced Prompt** in the output node

### 3. Clarification Flow
1. Enter an ambiguous prompt:
   ```
   Help me with my project
   ```
2. The **Critic Agent** will likely trigger a clarification panel
3. Select an option to provide more context
4. The enhancement continues with your input

### 4. Prompt Library
1. Click the **Templates** button in the header
2. Browse categories: Writing, Code, Creative, Analysis, Business
3. Click a template to load it into the Seed Prompt
4. Click **Enhance** to see it improve

### 5. Enhancement Settings
1. Click the **gear icon** on the right edge of the canvas
2. Adjust:
   - **Tone** — Casual ↔ Professional
   - **Style** — Concise / Balanced / Detailed / Creative
   - **Length** — Short ↔ Long
   - **Focus Areas** — Clarity, Examples, Structure, etc.

---

## Expected Outputs

| Input | Expected Enhancement |
|-------|---------------------|
| "Write about AI" | Detailed blog post request with structure, audience, tone |
| "Help me code" | Specific programming task with language, context, constraints |
| "Make it better" | Clarification request (too vague) |

---

## Known Limitations During Demo

- **Clarification triggers** — Sometimes appear randomly, not always when ambiguity exists
- **Enhancement quality** — Depends on Groq model performance
- **Sound effects** — Must enable in Settings if desired

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "API key not found" | Check `.env.local` has `GROQ_API_KEY=...` |
| Enhancement hangs | Check browser console for errors |
| Nodes don't appear | Hard refresh (Cmd+Shift+R) |
| No sound | Enable in Settings page |
