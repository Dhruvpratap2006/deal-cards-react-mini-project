# Deal Cards

A small React practice project — a "Blockbuster Deals" style card grid for computer accessories, rebuilt from a design screenshot using React.

Built as a first hands-on exercise in component structure, props, and rendering lists.

## What this covers

- Breaking a repeating UI into a reusable component (`DealCard`) instead of copy-pasting JSX 4 times
- Passing data into components via **props**
- Rendering a list with **`.map()`**, including the `key` prop and why it matters
- Component file structure — one component per file, `export default` / `import`
- Basic **Flexbox** layout — cards laid out in a row, and a column layout inside each card to pin the price strip to the bottom regardless of title length
- Component-level CSS (each component imports its own stylesheet)
- Styling a strikethrough old price next to a bold new price

## Tech used

- React (Vite)
- Plain CSS (Flexbox)

## Run locally

\`\`\`bash
npm install
npm run dev
\`\`\`

## Project structure

\`\`\`
src/
 ├── App.jsx              # holds the deals data array, maps it into cards
 ├── App.css
 └── components/
      ├── DealCard.jsx     # single card component, driven entirely by props
      └── DealCard.css
\`\`\`