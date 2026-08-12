import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site from https://<user>.github.io/qr-code-generator/,
// so `vite build --mode pages` prefixes every asset URL with that path. BASE_URL
// flows on to the router's basename. Local dev and preview stay at the root.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/qr-code-generator/' : '/',
  plugins: [react(), tailwindcss()],
}))
