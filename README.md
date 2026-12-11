# SANLIN TechText

A Vite + React implementation of the SANLIN wordmark using the official React Bits
[TechText](https://reactbits.dev/text-animations/tech-text) component (JavaScript + plain CSS).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The SANLIN wordmark is rendered in white on a black background. Hover over a letter to reveal
its dashed technical outline and particle details; click a letter to trigger its kick animation.

The component source and styles are in `src/components/TechText.jsx` and
`src/components/TechText.css`. The official registry lists no extra dependencies beyond React.
