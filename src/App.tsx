import './shared/global.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Boludle from './boludle/Boludle'
import BuildInfo from './shared/BuildInfo'
import Conexiones from './conexiones/Conexiones'
import { AnimatePresence, motion } from 'motion/react'
import GamesMenu from './shared/modals/GamesMenu'

function App() {
  return (
    <BrowserRouter basename="/">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/build/info" element={<BuildInfo />} />
          <Route path="/juegos" element={<GamesMenu />} />

          <Route path="/conexiones" element={<Conexiones />} />

          <Route path="/" element={<Boludle />} />
          <Route path="*" element={<Boludle />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}

export default App
