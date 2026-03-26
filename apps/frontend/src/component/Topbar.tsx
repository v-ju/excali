import { getCanvas } from "../utils/canvasEngine"
import { useCurrentToolStore } from "../utils/state"
import GenericButton from "./GenericButton"
import {Hand, MousePointerIcon, Square, DiamondIcon, Circle, ArrowRightIcon, MinusIcon, PencilIcon, LucideCaseSensitive, ImageIcon, EraserIcon, ShapesIcon } from "lucide-react"


export default function Topbar() {

  const iconBaseClass = "text-gray-800 dark:text-white size-5 stroke-1"
  
  return (
    <div className=" absolute border dark:border-none border-gray-200 rounded-md shadow-2xl top-2/12 right-5 bg-palette-light dark:bg-palette-dark">
        <div className="flex flex-col p-2 *:m-1">
          {/* /* <GenericButton icon={<Hand color="#000000" size={18} strokeWidth={1} className="hover:cursor-pointer"/>} tool="pan" title="Hand (panning tool)"/> */}
          <GenericButton icon={<MousePointerIcon className={`${iconBaseClass}`}  />}  tool="selection" title="Selection"/>
          <GenericButton icon={<Square className={`${iconBaseClass}`}/>} tool="rect" title="Rectangle"/>
          <GenericButton icon={<DiamondIcon className={`${iconBaseClass}`}/>} tool="diamond" title="Diamond"/>
          <GenericButton icon={<Circle className={`${iconBaseClass}`}/>} tool="ellipse" title="Ellipse"/>
          <GenericButton icon={<ArrowRightIcon className={`${iconBaseClass}`}/>} tool="arrow" title="Arrow" />
          <GenericButton icon={<MinusIcon className={`${iconBaseClass}`}/>} tool="line" title="Line"/>
          <GenericButton icon={<PencilIcon className={`${iconBaseClass}`}/>} tool="freeHand" title="Draw"/>
          <GenericButton icon={<LucideCaseSensitive className={`${iconBaseClass}`}/>} tool="text"  title="Text"/>
          {/* <GenericButton icon={<ImageIcon color="#000000" size={18} strokeWidth={1}/>}  tool="image" title="Insert Image"/> */}
          {/* <GenericButton icon={<EraserIcon color="#000000" size={18} strokeWidth={1}/>} tool="eraser" title="Eraser"/>  */}
          {/* <GenericButton icon={<ShapesIcon color="#000000" size={18} strokeWidth={1}/>} tool="more" title="More tools"/> */}
        </div>
    </div>    
  )
}


