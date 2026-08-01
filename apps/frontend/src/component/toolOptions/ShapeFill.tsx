import { Square } from "lucide-react"
import { useToolOptionState } from "../../utils/state"
import { fillColorPalette } from "../../utils/theme"
import { DefaultFill } from "../../customSVGs"
import { FillColor } from "../../utils/types"


export default function ShapeFill() {
    const mode = useToolOptionState(state => state.mode)
    const fillColorKey = useToolOptionState(state => state.fillColor)
    const setFillColor = useToolOptionState(state => state.setFillColor)
    const palette = fillColorPalette[mode]
    const activeColor = palette[fillColorKey]
  return (
    <div>
      <span className="text-xs font-light ml-1 dark:text-white">Background</span>
        <div className='flex items-center'>

            <div className="*:mx-1 *:my-2 flex items-center pr-3">
                {Object.entries(palette).map(([key, color]) => {
                    const isActive = key === fillColorKey
                    return (
                        color === "none" ?
                        (<button key={key} onClick={() => setFillColor(key as FillColor )} className={`border-none rounded ${isActive ? "ring-2 ring-blue-500" : ""} cursor-pointer`}>
                            <DefaultFill className="size-5"/>
                        </button> )
                        :
                        (<button key={key} onClick={() => setFillColor(key as FillColor )} style={{ backgroundColor: color }} className={`border-none rounded ${isActive ? "ring-1 ring-blue-500" : ""} cursor-pointer`}>
                            <Square size={20} strokeWidth={0}/>
                        </button>)
                    )
                })}                
            </div>

            <div className="after:mr-3 after:text-purple-400 after:content-['|'] " />

            <div>{
                activeColor === "none" ? 
                <button className={`border-none rounded my-1 items-center`}>
                    <DefaultFill className="size-7 border"/>
                </button> 
                :
                <button style={{backgroundColor: activeColor}}  className={`border-none size-7 rounded my-1 items-center`} >            
                    <Square size={20} strokeWidth={0}/>
                </button>
            }</div>            
        </div>       
    </div>
  )
}

