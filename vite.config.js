import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If deploying to GitHub Pages, set base to '/<REPO_NAME>/' before building.
// Example: base: '/sandhya-portfolio/'
export default defineConfig({
  plugins: [react()],
  // base: '/sandhya-portfolio/'
})
