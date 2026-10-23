import React from 'react'
import ReactDOM from 'react-dom/client'
import Layout from './components/Layout'
import './index.css'

// Shared mount for each HTML entry (index.html, about/index.html, contact/index.html)
export function renderPage(page) {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <Layout>{page}</Layout>
    </React.StrictMode>,
  )
}
