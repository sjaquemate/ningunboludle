import { motion } from 'motion/react'
import { Navbar } from '../../boludle/components/navbar/Navbar'
import { GameTransitionWrapper } from '../transitions'

function GameTile({ text }: { text: string }) {
  return (
    <div className="flex justify-center">
      <p className="px-2 bg-white text-2xl font-bold text-black">{text}</p>
    </div>
  )
}

export default function GamesMenu() {
  return (
    <div className="flex flex-col">
      <Navbar>
        <div></div>
        <div></div>
      </Navbar>
      <GameTransitionWrapper>
        <div className="flex flex-col grow items-center justify-center">
          <div className="flex flex-col gap-y-2">
            <GameTile text="Boludle" />
            <GameTile text="Conexiones Argentinas" />
          </div>
        </div>
      </GameTransitionWrapper>
    </div>
  )
}
