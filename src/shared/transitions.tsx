import { ReactNode } from 'react'
import { motion } from 'motion/react'

export function GameTransitionWrapper({children}: {children: ReactNode}) {
  return (
    <motion.div
      layoutId='game-transition'
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: .3 }}
  >
      {children}
    </motion.div>
  )
}