import { useNavigate } from '@tanstack/react-router'
import { Dialog, DialogPanel } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { conexionesRoute } from '../../App'
import { boludleTileColors, conexionesTileColors } from '../colors'

const { correct: G, present: Y, absent: A } = boludleTileColors
const [C1, C2, C3, C4] = conexionesTileColors

function GameTile({
  title,
  description,
  preview,
  onClick,
}: {
  title: string
  description: string
  preview: string[][]
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4 w-full p-4 text-left border-2 border-gray-200 hover:border-gray-400 hover:shadow-md transition"
    >
      <div className="flex flex-col gap-1 shrink-0 w-24">
        {preview.map((row, r) => (
          <div key={r} className="flex gap-1">
            {row.map((color, c) => (
              <div key={c} className={`h-4 w-4 rounded-sm ${color}`} />
            ))}
          </div>
        ))}
      </div>
      <div>
        <p className="text-xl font-bold text-black">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </button>
  )
}

export default function GamesMenu({ close }: { close: () => void }) {
  const navigate = useNavigate()
  const go = (to: string) => {
    close()
    navigate({ to })
  }

  return (
    <Dialog open onClose={close} className="relative z-[9999]">
      <DialogPanel className="fixed inset-y-0 left-0 w-full max-w-md shadow-xl flex flex-col items-center justify-center bg-white animate-slide-in-left">
        <div className="absolute top-0 left-0 flex items-center h-[3rem]">
          <XMarkIcon className="h-6 w-6 ml-4 cursor-pointer" onClick={close} />
        </div>
        <div className="flex flex-col gap-y-3 w-full px-6">
          <h2 className="text-2xl font-bold text-black mb-2">Juegos</h2>
          <GameTile
            title="Boludle"
            description="Adiviná la palabra en 6 intentos"
            preview={[
              [A, Y, A, A, G],
              [Y, G, A, G, A],
              [G, G, G, G, G],
            ]}
            onClick={() => go('/')}
          />
          <GameTile
            title="Conexiones Argentinas"
            description="Encontrá los 4 grupos de 4 palabras"
            preview={[
              [C1, C1, C1, C1],
              [C2, C2, C2, C2],
              [C3, C3, C3, C3],
              [C4, C4, C4, C4],
            ]}
            onClick={() => go(conexionesRoute.id)}
          />
        </div>
      </DialogPanel>
    </Dialog>
  )
}
