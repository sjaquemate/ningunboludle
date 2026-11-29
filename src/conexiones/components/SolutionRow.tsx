import { twMerge } from 'tailwind-merge'
import { useDelay } from '../hooks'
import { Grouping } from '../useGameState'
import { conexionesTileColors } from '../../shared/colors'

export type Solution = Grouping

export function SolutionRow({
  height,
  solution,
}: {
  height?: number
  solution?: Solution
}) {
  const active = useDelay(!!solution, 1_500)

  return (
    <div
      hidden={!active}
      className={twMerge(
        'w-full select-none transition rounded-md animate-bounce',
        conexionesTileColors[(solution?.difficulty ?? 0) - 1] ?? 'bg-black',
        active ? 'opacity-100' : 'opacity-0',
        active && 'animate-scale-big-normal',
      )}
      style={{ height: height, zIndex: 100 }}
    >
      <div className="flex flex-col h-full justify-center items-center uppercase">
        <div className="text-center font-bold">{solution?.group}</div>
        <div>{solution?.words.join(', ')}</div>
      </div>
    </div>
  )
}
