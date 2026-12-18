# Survey Campaign Builder

Configure a survey popup from **Content** and **Styling** tabs and watch a live mobile preview update on every keystroke (no save button).

**Live demo:** _add your Vercel/Netlify URL here after deploying_

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Tech stack

React 18, JavaScript (JSX), Vite, plain CSS, lottie-web (for Lottie thank-you media).

## Folder structure

```
src/
  App.jsx                  # owns all state: content, styles, preview page
  App.css
  styleSchema.js           # every styling control + default, defined once
  styleUtils.js            # style -> CSS helpers, file readers
  components/
    Field.jsx              # reusable controls (color, number, select, toggle, align, file)
    ContentPanel.jsx       # intro, question editor, logic, thank-you editor
    StylePanel.jsx         # renders styleSchema sections
    Preview.jsx            # phone preview: sheet, options, comments, CTA, cross, thank-you
```

## How it works

- **Single source of truth:** `content` and `styles` live in `App`; both panels edit them and `Preview` only reads them, so the preview is always in sync.
- **Schema-driven styling:** `styleSchema.js` lists each section's fields. The Styling tab and default values are generated from it, so a new control is one line.
- **Dynamic questions:** changing "Number of survey pages" resizes the questions array and keeps existing answers.
- **Options:** minimum 2, add/delete freely. **Logic:** "if answer is X, go to Question N / Thank you" (mock UI, but it works in the preview).
- **Thank-you media:** PNG, JPG, JPEG, GIF and Lottie (.json).
- **Preview helpers:** page chips switch pages, **Replay** re-runs the display delay.

## Deployment

1. Push to GitHub.
2. Import the repo in Vercel or Netlify (build: `npm run build`, output: `dist`).
3. Paste the URL at the top of this file.
