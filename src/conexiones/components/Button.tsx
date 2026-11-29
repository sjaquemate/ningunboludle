import { useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'

export function Button({
  label,
  onSubmit,
  active,
  filled,
  timeoutAfterClick,
  onClickInactive,
}: {
  label: string
  onSubmit: () => void
  active: boolean
  filled?: boolean
  timeoutAfterClick: number
  onClickInactive?: () => void
}) {
  const [justClicked, setJustClicked] = useState(false)
  const disabled = !active || justClicked

  useEffect(() => {
    if (justClicked) {
      setTimeout(() => setJustClicked(false), timeoutAfterClick)
    }
  }, [justClicked, timeoutAfterClick])

  function onClick() {
    if (!active && onClickInactive) {
      onClickInactive()
    }
    if (!disabled) {
      setJustClicked(true)
      onSubmit()
    }
  }

  return (
    <button
      onClick={onClick}
      className={twMerge(
        // matches the word tiles: white, rounded-sm, bold uppercase
        'rounded-sm px-4 py-2 font-bold uppercase text-sm select-none shadow-sm',
        'transition duration-300',
        filled ? 'bg-blue-500 text-white' : 'bg-white text-black', // blue = Boludle ENTER key
        disabled ? 'opacity-50 cursor-default' : 'hover:brightness-95 active:scale-95',
      )}
    >
      {label}
    </button>
  )
}
