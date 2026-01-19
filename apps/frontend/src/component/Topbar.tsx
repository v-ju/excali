import GenericButton from "./GenericButton"
import {Hand, MousePointerIcon, Square, DiamondIcon, Circle, ArrowRightIcon, MinusIcon, PencilIcon, LucideCaseSensitive, ImageIcon, EraserIcon, ShapesIcon } from "lucide-react"


function Topbar() {
  return (
    <div className="flex absolute border border-gray-200 rounded-md shadow-2xl top-4 left-1/2 -translate-x-1/2 bg-white">
        <div className="p-2">
          {/* /* <GenericButton icon={<Hand color="#000000" size={18} strokeWidth={1} className="hover:cursor-pointer"/>} tool="pan" title="Hand (panning tool)"/> */}
          <GenericButton icon={<MousePointerIcon color="#000000" size={18} strokeWidth={1}/>}  tool="selection" title="Selection"/>
          <GenericButton icon={<Square color="#000000" size={18} strokeWidth={1}/>} tool="rect" title="Rectangle"/>
          <GenericButton icon={<DiamondIcon color="#000000" size={18} strokeWidth={1}/>} tool="diamond" title="Diamond"/>
          <GenericButton icon={<Circle color="#000000" size={18} strokeWidth={1} />} tool="ellipse" title="Ellipse"/>
          <GenericButton icon={<ArrowRightIcon color="#000000" size={18} strokeWidth={1}/>} tool="arrow" title="Arrow" />
          <GenericButton icon={<MinusIcon color="#000000" size={18} strokeWidth={1}/>} tool="line" title="Line"/>
          <GenericButton icon={<PencilIcon color="#000000" size={18} strokeWidth={1}/>} tool="freeHand" title="Draw"/>
           <GenericButton icon={<LucideCaseSensitive color="#000000" size={18} strokeWidth={1}/>} tool="text"  title="Text"/>
          {/* <GenericButton icon={<ImageIcon color="#000000" size={18} strokeWidth={1}/>}  tool="image" title="Insert Image"/> */}
          {/* <GenericButton icon={<EraserIcon color="#000000" size={18} strokeWidth={1}/>} tool="eraser" title="Eraser"/>  */}
          {/* <GenericButton icon={<ShapesIcon color="#000000" size={18} strokeWidth={1}/>} tool="more" title="More tools"/> */}
        </div>
    </div>    
  )
}

export default Topbar
