import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// The page must be provably unable to phone home: `connect-src 'none'` makes the
// "nothing you type leaves this browser" claim enforceable by the browser rather
// than by trust. It is injected at build time only — the dev server's HMR socket
// and React Refresh preamble need connections and inline script that production
// does not.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'", // React style attributes
  "font-src 'self'",
  "img-src 'self' data: blob:", // the mark is a data: URL; SVG export is a blob:
  "connect-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ')

const csp = (): Plugin => ({
  name: 'inject-csp',
  transformIndexHtml: (html) =>
    html.replace(
      '<meta charset="UTF-8" />',
      `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`
    ),
})

// GitHub Pages serves the site from https://<user>.github.io/qrcode-generator/,
// so `vite build --mode pages` prefixes every asset URL with that path. BASE_URL
// flows on to the router's basename. Local dev and preview stay at the root.
// The base must match the repo name exactly; a mismatch ships a blank page with
// a 404 on every asset.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/qrcode-generator/' : '/',
  plugins: [react(), tailwindcss(), ...(mode === 'pages' ? [csp()] : [])],
}))
