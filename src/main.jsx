import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// NOTE: StrictMode is intentionally omitted. Its double-invoking of render
// under React 18 can interfere with the freeCodeCamp test runner.
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
