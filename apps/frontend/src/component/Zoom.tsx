import { Plus, Minus } from "lucide-react"
import { useTransformationToolStore } from "../utils/state"
import { zoomIn, zoomOut } from "../utils/globalFunctions"


export default function Zoom() {

  const currentScale = useTransformationToolStore((state) => (state.scale))
  const scale = Math.floor(currentScale * 100) 

  const {reset} = useTransformationToolStore.getState()

  const iconBaseClass = "palette-btn-inactive dark:text-white text-black border-none flex justify-center items-center h-9 w-10 max-md:h-6 max-md:w-7"
  
  return (
    <div className="absolute bottom-5 max-md:bottom-3 left-4 ">
      <div className="flex shadow-2xl ">

          <button className={`${iconBaseClass} rounded-l-sm `} onClick={zoomIn}>
            <Plus strokeWidth={1} className="p-1"/>
          </button>

          <div className="px-2 bg-btn-light-primary dark:bg-btn-dark-primary flex" onClick={reset}>
            <button className="dark:text-white cursor-pointer text-black font-light max-md:text-xs">{scale}%</button>
          </div>

          <button className={`${iconBaseClass} rounded-r-sm`} onClick={zoomOut}>
            <Minus strokeWidth={1} className="p-1"/>
          </button>

      </div>
    </div>
  )
}


