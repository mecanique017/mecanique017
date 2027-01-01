import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'
import { demarrerSync } from './lib/sync'

void demarrerSync()
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
