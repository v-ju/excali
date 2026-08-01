import { Square } from 'lucide-react'
import { useToolOptionState } from '../../utils/state'
import { strokePalette } from '../../utils/theme'
import { StrokeColor } from '../../utils/helpers/types'



export default function StrokeOptions() {
    const mode = useToolOptionState(state => state.mode)
    const strokeKey = useToolOptionState(state => state.strokeColor)
    const setStrokeColor = useToolOptionState(state => state.setStrokeColor)
    const palette = strokePalette[mode]
    const activeColor = palette[strokeKey]
return <div>
        <span className="text-sm font-light ml-1 dark:text-white">Stroke</span>
        <div className='flex items-center'>

            <div className="*:mx-1 *:my-2 flex items-center pr-3">
                {Object.entries(palette).map(([key, color]) => {
                    const isActive = key === strokeKey
                    return (
                        <button key={key} onClick={() => setStrokeColor(key as StrokeColor )} style={{ backgroundColor: color }} className={`border-none rounded ${isActive ? "ring-1 ring-blue-500" : ""} cursor-pointer`}>
                            <Square size={20} strokeWidth={0}/>
                        </button>
                    )
                })}
            </div>

            <div className="after:mr-3 after:text-purple-400 after:content-['|'] "/>
            
            <button style={{backgroundColor: activeColor}}  className={`border-none size-7 rounded my-1 items-center`} >            
                <Square size={28} strokeWidth={0}/>
            </button>
    </div>       
</div>
 
}


