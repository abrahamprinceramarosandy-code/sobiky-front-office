import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

// Sans cette classe, aucun élément n'est masqué en attendant son animation (voir index.css).
if ('IntersectionObserver' in window) document.documentElement.classList.add('anim')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
