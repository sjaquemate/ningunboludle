import { Bars3Icon } from '@heroicons/react/24/outline'
import { useState } from 'react'
import GamesMenu from '../../../shared/modals/GamesMenu'

type Props = {
  // setIsInfoModalOpen: (value: boolean) => void

  // setIsStatsModalOpen: (value: boolean) => void
  // toggleGameMenuOpen: () => void
  children: React.ReactNode[]
}

function Banner() {
  return (
    <div className="flex items-center justify-center px-5 py-2 bg-amber-200">
      <div className="text-sm mx-5 text-center">
        <span className="italic">
          Que todos los chicos en Argentina puedan leer{' '}
        </span>
        <span>🤍 </span>
        <span className="italic">Ayudá donando</span>
        <span> </span>
        <a
          className="underline italic font-bold"
          href="https://www.leer.org/donar"
        >
          leer.org/donar
        </a>
      </div>
    </div>
  )
}

export const Navbar = (props: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="sticky top-0 z-50">
      {/*<Banner />*/}
      <div className="flex items-center h-[3rem] bg-white">
        <div className="w-16">
          <button
            aria-label="menu"
            className="ml-4 align-middle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-1 justify-center items-center">
          {props.children.at(0)}
        </div>
        <div className="flex justify-end w-16 mr-4">
          {props.children.slice(1)}
        </div>
      </div>
      <hr></hr>
      {isMenuOpen && <GamesMenu close={() => setIsMenuOpen(false)} />}
    </div>
  )
}
