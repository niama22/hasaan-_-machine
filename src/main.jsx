import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { LangProvider } from './i18n.jsx'
import './styles.css'

// /admin : espace de gestion (chargé seulement quand on l'ouvre)
const Admin = lazy(() => import('./admin/Admin.jsx'))
const isAdmin = /^\/admin\/?$/.test(window.location.pathname)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isAdmin ? (
      <LangProvider>
        <Suspense fallback={null}>
          <Admin />
        </Suspense>
      </LangProvider>
    ) : (
      <App />
    )}
  </React.StrictMode>
)
