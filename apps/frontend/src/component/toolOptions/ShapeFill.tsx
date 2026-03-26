import { Square } from "lucide-react"
import { useToolOptionState } from "../../utils/state"
import { fillColorPalette } from "../../utils/theme"
import { FillColor } from "../../utils/types"
import { DefaultFill } from "../../customSVGs"


export default function ShapeFill() {
    const mode = useToolOptionState(state => state.mode)
    const fillColorKey = useToolOptionState(state => state.fillColor)
    const setFillColor = useToolOptionState(state => state.setFillColor)
    const palette = fillColorPalette[mode]
    const activeColor = palette[fillColorKey]
  return (
    <div>
      <span className="text-sm font-light ml-1 dark:text-white">Background</span>
        <div className='flex items-center'>

            <div className="*:mx-1 *:my-2 flex items-center pr-3">
                {Object.entries(palette).map(([key, color]) => {
                    const isActive = key === fillColorKey
                    return (
                        color === null ?
                        (<button key={key} onClick={() => setFillColor(key as FillColor )} className={`border-none rounded ${isActive ? "ring-2 ring-blue-500" : ""} cursor-pointer`}>
                            <DefaultFill className="size-6"/>
                        </button> )
                        :
                        (<button key={key} onClick={() => setFillColor(key as FillColor )} style={{ backgroundColor: color }} className={`border-none rounded ${isActive ? "ring-1 ring-blue-500" : ""} cursor-pointer`}>
                            <Square size={25} strokeWidth={0}/>
                        </button>)
                    )
                })}
                
            </div>

            <div className="after:mr-3 after:text-purple-400 after:content-['|'] " />

            <div>{
                activeColor === null ? 
                <button className={`border-none rounded my-1 items-center`}>
                    <DefaultFill className="size-7 border"/>
                </button> 
                :
                <button style={{backgroundColor: activeColor}}  className={`border-none size-7 rounded my-1 items-center`} >            
                <Square size={28} strokeWidth={0}/>
                </button>
            }</div>
            
        </div>       
    </div>
  )
}

