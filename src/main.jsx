import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { preloadedRoute } from './routePreload'

const container = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

const mount = () => {
  if (container.firstElementChild) {
    ReactDOM.hydrateRoot(container, app)
  } else {
    ReactDOM.createRoot(container).render(app)
  }
}

const routeChunks = {
  '/about': () => import('./pages/AboutPage'),
  '/services': () => import('./pages/ServicesPage'),
  '/projects': () => import('./pages/ProjectsPage'),
  '/experience': () => import('./pages/ExperiencePage'),
  '/contact': () => import('./pages/ContactPage'),
  '/resume': () => import('./components/Resume'),
}

const path = window.location.pathname.replace(/\/+$/, '') || '/'
const loadCurrentRoute = path.startsWith('/projects/')
  ? () => import('./pages/ProjectDetailPage')
  : routeChunks[path]

const start = () => {
  if (!loadCurrentRoute) {
    mount()
    return
  }
  loadCurrentRoute()
    .then((mod) => {
      preloadedRoute.path = path
      preloadedRoute.Component = mod.default
      mount()
    })
    .catch(() => mount())
}

if ('requestIdleCallback' in window) {
  window.requestIdleCallback(start, { timeout: 2000 })
} else {
  setTimeout(start, 100)
}