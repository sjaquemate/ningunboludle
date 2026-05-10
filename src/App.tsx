import "./shared/global.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Boludle from './boludle/Boludle'
import BuildInfo from './shared/BuildInfo'
import Conexiones from './conexiones/Conexiones'

function App() {

  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/build/info" element={<BuildInfo />} />
        <Route path="/conexiones" element={<Conexiones />} />

        <Route path="/" element={<Boludle />} />
        <Route path="*" element={<Boludle />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App
