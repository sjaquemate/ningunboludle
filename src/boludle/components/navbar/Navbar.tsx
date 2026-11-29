import {
  ChartBarIcon,
  InformationCircleIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline'
import { useNavigate } from '@tanstack/react-router'
import { gamesMenuRoute } from '../../../App'

type Props = {
  // setIsInfoModalOpen: (value: boolean) => void

  // setIsStatsModalOpen: (value: boolean) => void
  // toggleGameMenuOpen: () => void
  children: React.ReactNode[]
  closeMenu?: boolean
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
  const navigate = useNavigate()

  return (
    <div className="sticky top-0 z-50">
      {/*<Banner />*/}
      <div className="flex items-center h-[3rem] bg-white">
        <div className="w-24">
          <Bars3Icon
            className="h-6 w-6 ml-4 cursor-pointer"
            onClick={() =>
              props.closeMenu
                ? () => {}
                : navigate({to: gamesMenuRoute.id})
            }
          />
        </div>
        <div className="flex flex-1 justify-center items-center">
          {props.children.at(0)}
        </div>
        <div className="flex justify-end w-24 mr-4">
          {props.children.slice(1)}
        </div>
      </div>
      <hr></hr>
    </div>
  )
}
