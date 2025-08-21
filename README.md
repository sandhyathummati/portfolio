# Sandhya Thummati – Portfolio (React + Vite + Tailwind)

A clean, responsive portfolio for a Full Stack Java Developer.

## Quick Start

```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev

# 3) Build for production
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repo (e.g., `sandhya-portfolio`) and push this project.
2. In `vite.config.js`, set:
```js
export default defineConfig({
  plugins: [react()],
  base: '/sandhya-portfolio/'
})
```
3. Install dependencies and deploy:
```bash
npm install
npm run deploy
```
This publishes the `dist` folder to the `gh-pages` branch. Then enable **Settings → Pages → Deploy from branch → gh-pages**.

## Customize

- Update `src/data.js` with your latest info and project links.
- Replace the placeholder `profile.location` or add a photo if you like.
- Change colors and spacing via `src/styles.css` or Tailwind config.

## Tech

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Lucide icons
