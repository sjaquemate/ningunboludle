import { useNavigate } from '@tanstack/react-router'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { boludleRoute, conexionesRoute } from '../../App'

function GameTile({ text }: { text: string }) {
  return (
    <div className="flex justify-center">
      <p className="px-2 bg-white text-2xl font-bold text-black">{text}</p>
    </div>
  )
}

export default function GamesMenu({ close }: { close: () => void }) {
  const navigate = useNavigate()
  const go = (to: string) => {
    close()
    navigate({ to })
  }

  return (
    <div className="fixed inset-y-0 left-0 w-full max-w-md shadow-xl flex flex-col items-center justify-center bg-white animate-slide-in-left">
      <div className="absolute top-0 left-0 flex items-center h-[3rem]">
        <XMarkIcon className="h-6 w-6 ml-4 cursor-pointer" onClick={close} />
      </div>
      <div className="flex flex-col gap-y-2">
        <div className="cursor-pointer" onClick={() => go(boludleRoute.id)}>
          <GameTile text="Boludle" />
        </div>
        <div className="cursor-pointer" onClick={() => go(conexionesRoute.id)}>
          <GameTile text="Conexiones Argentinas" />
        </div>
      </div>
    </div>
  )
}
