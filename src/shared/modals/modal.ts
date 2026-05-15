import { useState } from 'react'

export function useModalState(initial: boolean): ModalState {
  const [isOpen, setIsOpen] = useState(initial)
  return {
    isOpen: isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }
}

export type ModalState = {
  isOpen: boolean
  open: () => void
  close: () => void
}
