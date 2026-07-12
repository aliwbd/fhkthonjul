import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Header from './Components/Layout/header/Header.tsx'
// import Prods from './Components/Layout/header/prods.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />,<Header />
    {/* ,<Prods /> */}
  </StrictMode>,
)
