import { useEffect } from 'react'
import { useContainer } from './hooks'
import { twMerge } from 'tailwind-merge'

export type TileTransitionStatus = 'solved' | 'attempt' | 'wrong' | undefined

export type TileData = {
  word: string
  selected: boolean
  status: TileTransitionStatus
  setSelected: (selected: boolean) => void
  dx: number
  dy: number
}

export type Position = {
  i: number
  j: number
}

export function Tile({
  setTileHeight,
  tileData,
  containerWidth,
}: {
  setTileHeight: (height: number) => void
  tileData: TileData
  containerWidth?: number
}) {
  const { word, status, selected, setSelected, dx, dy } = tileData
  const longestLine = Math.max(...word.split('\n').map((p) => p.length))
  // scale to the tile's own width (cqw), so board and info-modal tiles both fit; 0.8em ≈ widest avg bold uppercase char
  const fontSize = `min(19cqw, 20px, calc((100cqw - 8px) / ${longestLine * 0.8}))`

  const { ref: tileRef, height: tileHeight, width: tileWidth } = useContainer()

  useEffect(() => {
    if (tileHeight) {
      setTileHeight(tileHeight)
    }
  }, [tileHeight, setTileHeight])

  const onClick = () => {
    setSelected(!selected)
  }

  const singleTranslation =
    containerWidth && tileWidth
      ? tileWidth + (containerWidth - 4 * tileWidth) / 3
      : 0
  const translateX = dx * singleTranslation
  const translateY = dy * singleTranslation

  const zIndex = 16

  let animation = ''
  if (status === 'attempt') {
    animation = 'animate-bounce-attempt'
  } else if (status === 'wrong') {
    animation = 'animate-shake-wrong'
  }

  return (
    <div
      ref={tileRef}
      key={word}
      onClick={onClick}
      className="cursor-pointer aspect-square transition [container-type:inline-size]"
      style={{
        transform: `translate(${translateX}px, ${translateY}px)`,
        transitionDuration: `400ms`,
        transitionDelay: `1000ms`,
        opacity: status === 'solved' ? 0 : 1,
        zIndex: zIndex,
      }}
    >
      <div
        className={twMerge(
          'w-full h-full rounded-sm transition',
          selected ? 'bg-slate-500' : 'bg-white',
          animation,
        )}
      >
        <div
          key={word}
          style={{ fontSize }}
          className={twMerge(
            'flex h-full w-full px-1 items-center justify-center font-bold uppercase select-none whitespace-pre text-center',
            selected ? 'text-white' : 'text-black',
          )}
        >
          {word}
        </div>
      </div>
    </div>
  )
}
