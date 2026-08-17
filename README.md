# React Like Card — Mini Project

A small React app demonstrating **props** and the **useState** hook.

## What it demonstrates
- `App.jsx` holds an array of titles and renders one `<Card>` per title,
  passing each title down as a **prop**.
- `Card.jsx` uses the **`useState`** hook to track its own `liked` boolean.
- Clicking "Like" / "Unlike" toggles that state and updates:
  - the label text (`Liked` / `Not Liked`)
  - the button style/text
- Each card's like state is completely independent — liking one card
  doesn't affect the others, because each `<Card>` instance has its own
  `useState` call.

## Run it locally
```bash
npm install
npm run dev
```
Open the printed URL (usually `http://localhost:5173`).
