import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/global.scss";
import "./styles/index.scss";

import Singers from './Singers.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Singers />
  </StrictMode>,
)
