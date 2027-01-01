import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// A new deployment replaces the file names of lazy pages. Reload once to get the new ones.
window.addEventListener('vite:preloadError', (event) => {
  if (Date.now() - Number(sessionStorage.getItem('reloaded-at')) < 10000) return
  sessionStorage.setItem('reloaded-at', Date.now())
  event.preventDefault()
  window.location.reload()
})

// Reuse the prerendered HTML only if it is for the page being opened
if (root.dataset.path === (window.location.pathname.replace(/\/+$/, '') || '/') && root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
