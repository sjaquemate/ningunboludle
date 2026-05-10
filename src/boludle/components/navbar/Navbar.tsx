import { ChartBarIcon, InformationCircleIcon } from '@heroicons/react/outline'
import ImgMate from '../../../assets/mate.png'

type Props = {
  setIsInfoModalOpen: (value: boolean) => void
  setIsStatsModalOpen: (value: boolean) => void
  setIsSettingsModalOpen: (value: boolean) => void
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

export const Navbar = ({ setIsInfoModalOpen, setIsStatsModalOpen }: Props) => {
  return (
    <div className="mb-[2%]">
      <Banner />
      <div className="flex items-center h-[3rem] px-5">
        <div className="flex-none w-24"></div>
        <div className="flex flex-1 justify-center items-center">
          <p className="text-xl font-bold dark:text-white">Boludle</p>
          <img
            className="h-6 w-6 ml-1 cursor-pointer dark:stroke-white"
            src={ImgMate}
            alt=""
          />
        </div>
        <div className="flex flex-none w-24">
          <InformationCircleIcon
            className="h-6 w-6 mr-2 cursor-pointer dark:stroke-white"
            onClick={() => setIsInfoModalOpen(true)}
          />
          <ChartBarIcon
            className="h-6 w-6 mr-3 cursor-pointer dark:stroke-white"
            onClick={() => setIsStatsModalOpen(true)}
          />
          {/* <CogIcon
            className="h-6 w-6 cursor-pointer dark:stroke-white"
            onClick={() => setIsSettingsModalOpen(true)}
          /> */}
        </div>
      </div>
      <hr></hr>
    </div>
  )
}
