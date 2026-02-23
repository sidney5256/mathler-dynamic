# Mathler Dynamic

A Wordle‑style math puzzle game built for the **Dynamic Labs Frontend Take‑Home**.  
Players guess mathematical expressions that equal a target number within six tries.

---

## Features

- **Wordle‑style gameplay** — color feedback for each character (green, yellow, gray)  
- **Operator precedence** respected (`*` and `/` before `+` and `-`)  
- **Local persistence** — progress saved in `localStorage`  
- **Login stub** — placeholder for Dynamic authentication  
- **Clean React architecture** with hooks and modular components  
- **Inline styling** for simplicity and portability  
- **Unit tests** for core logic (`evaluate` and `feedback`)

---

## Tech Stack

- **React 18 + TypeScript**
- **mathjs** for safe expression evaluation
- **CRACO** for Webpack customization
- **Jest** for testing

---

## Design Decisions

1. **Local persistence**  
   Game state (`guesses`, `feedbacks`, `status`) is stored in `localStorage` via `useGameState.ts`.

2. **Dynamic SDK removal**  
   The official SDK was removed due to Solana dependency conflicts.  
   A stubbed `useDynamicUser.ts` and `Login.tsx` simulate authentication and metadata updates.

3. **Inline styling**  
   Used for all components to keep the code self‑contained and easy to review.

4. **Safe evaluation**  
   All math expressions are parsed through `mathjs.evaluate()` with validation to reject invalid input.

---

## Testing

Run unit tests for `evaluate.ts` and `feedback.ts`:
```bash
npm test
```

## Running Locally

git clone <your_repo_url>
cd mathler-dynamic
npm install
npm start

Then open http://localhost:3000.

## Deployment

Deployed easily on Vercel or Netlify:

npm run build

Upload the build/ directory or connect the GitHub repo directly.

## Known Limitations

Dynamic SDK integration is stubbed (no real metadata persistence).
No crypto minting or token rewards implemented.
Basic inline styling; not mobile‑optimized.

## Future Improvements

Re‑enable Dynamic SDK once Solana dependency is patched.
Add NFT reward or token counter for solved puzzles.
Improve animations and mobile responsiveness.