import { CrossHatch, Filled, Hachure } from "../../customSVGs"
import { useToolOptionState } from "../../utils/state"
import { fillColorPalette } from "../../utils/theme"



export default function FillOptions() {

    const mode = useToolOptionState(state => state.mode)
    const currentFill = useToolOptionState(state => state.fill)
    const setFill = useToolOptionState(state => state.setFill)
    const fillColorKey = useToolOptionState(state => state.fillColor)
    const resolvedColor = fillColorPalette[mode][fillColorKey]
    if (resolvedColor === null) return
    
    return ( 
        <div>
            <span className="text-sm font-light ml-1 dark:text-white">Fill</span>
            <div className="flex *:mx-2 *:my-2">

                <button className={`palette-btn-base ${currentFill === "crosshatch" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setFill("crosshatch")}>
                    <CrossHatch className="palette-icon"/>
                </button>

                <button className={`palette-btn-base ${currentFill === "hachure" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setFill("hachure")}>
                    <Hachure className="palette-icon"/>
                </button>

                <button className={`palette-btn-base ${currentFill === "fill" ? "palette-btn-active" : "palette-btn-inactive"}`}
                onClick={() => setFill("fill")}>
                    <Filled className="palette-icon"/>
                </button>

            </div>
        </div> 
    )
}
