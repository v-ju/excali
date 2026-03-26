
import StrokeOptions from "../component/toolOptions/StrokeOptions"
import FillOptions from "../component/toolOptions/FillOptions"
import StrokeWidth from "../component/toolOptions/StrokeWidth"
import StrokeStyle from "../component/toolOptions/StrokeStyle"
import Sloppiness from "../component/toolOptions/Sloppiness"
import ShapeFill from "../component/toolOptions/ShapeFill"

import { useCurrentToolStore } from "../utils/state"

export default function ToolOptionsPalette() {

  const currentTool = useCurrentToolStore((state) => state.currentTool)
  if(currentTool === "selection") return
  
  return (
    <div className="flex absolute top-20 left-4 border-none rounded-xl bg-palette-light dark:bg-palette-dark">
      <div className="bg-pink w-65 border border-gray-200 dark:border-none rounded-xl shadow-2xl">
        <div className="p-3 *:my-3">
            <StrokeOptions/>
            <ShapeFill/>
            <FillOptions/>
            <StrokeWidth/>
            <StrokeStyle/>
            <Sloppiness/>
        </div>
      </div>
    </div>
  )
}


