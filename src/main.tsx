import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { JobsProvider } from './context/JobsContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <JobsProvider>
      <App />
    </JobsProvider>
  </StrictMode>,
)
