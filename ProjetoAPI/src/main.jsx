import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import APIexec1 from './Componentes/APIexec1.jsx'
import Consultaendereco from './Componentes/Consultaendereco.jsx'
import APIexecRaposa from './Componentes/APIexecRaposa.jsx'
import Transportadora from './Componentes/Transportadora.jsx'
import GestaoProdutos from './Componentes/GestaoProdutos.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <APIexec1 />
    <Consultaendereco />
    <APIexecRaposa />
    <Transportadora />
    <GestaoProdutos />
  </StrictMode>,
)
