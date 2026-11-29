import { Navbar } from '../../boludle/components/navbar/Navbar'
import { GameTransitionWrapper } from '../transitions'
import { useNavigate } from '@tanstack/react-router'
import { boludleRoute, conexionesRoute } from '../../App'

function GameTile({ text }: { text: string }) {
  return (
    <div className="flex justify-center">
      <p className="px-2 bg-white text-2xl font-bold text-black">{text}</p>
    </div>
  )
}

export default function GamesMenu() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col">
      <Navbar>
        <div></div>
        <div></div>
      </Navbar>
      <GameTransitionWrapper>
        <div className="flex flex-col grow items-center justify-center">
          <div className="flex flex-col gap-y-2">
            <div onClick={() => navigate({ to: boludleRoute.id })}>
              <GameTile text="Boludle" />
            </div>
            <div onClick={() => navigate({ to: conexionesRoute.id })}>
              <GameTile text="Conexiones Argentinas" />
            </div>
          </div>
        </div>
      </GameTransitionWrapper>
    </div>
  )
}
