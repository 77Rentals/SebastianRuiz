import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { meta } from '@/content/site'
import { LangProvider } from '@/lib/lang'
import { Home } from '@/pages/Home'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider meta={meta.home}>
      <Home />
    </LangProvider>
  </StrictMode>,
)
