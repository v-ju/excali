import { Square } from 'lucide-react'
import { useToolOptionState } from '../../utils/state'
import { canvasPalette } from '../../utils/theme'
import { CanvasColor } from '../../utils/helpers/types'



export default function CanvasBg() {
    const mode = useToolOptionState(state => state.mode)
    const canvasKey = useToolOptionState(state => state.canvasColor)
    const setCanvasColor = useToolOptionState(state => state.setCanvasColor)
    const palette = canvasPalette[mode]
return <div>
        <span className="text-sm font-light ml-1 dark:text-white">Canvas</span>
        <div className='flex items-center'>

            <div className="*:mx-1 *:my-2 flex items-center pr-3">
                {Object.entries(palette).map(([key, color]) => {
                    const isActive = key === canvasKey
                    return (
                        <button key={key} onClick={() => setCanvasColor(key as CanvasColor )} style={{ backgroundColor: color }} className={`dark:border dark:border-white border border-gray-300 rounded ${isActive ? "ring-1 ring-blue-500 border-none" : ""} cursor-pointer`}>
                            <Square size={22} strokeWidth={0}/>
                        </button>
                    )
                })}
            </div>
    </div>       
</div>
 
}


