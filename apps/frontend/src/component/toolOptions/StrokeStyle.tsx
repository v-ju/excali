import { Dashed, Dotted, Solid } from "../../customSVGs"
import { useToolOptionState } from "../../utils/state"

export default function StrokeStyle() {
    const strokeStyleKey = useToolOptionState(state => state.strokeStyle)
    const setStrokeStyle = useToolOptionState(state => state.setStrokeStyle)

  return( 
    <div>
        <span className="text-sm font-light ml-1 dark:text-white">Stroke Style</span>
        <div className="flex *:mx-2 *:my-2">
            
            <button className={`palette-btn-base ${strokeStyleKey === "solid" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setStrokeStyle("solid")}>
                <Solid className="palette-icon"/>
            </button>

            <button className={`palette-btn-base ${strokeStyleKey === "dashed" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setStrokeStyle("dashed")}>
                <Dashed className="palette-icon"/>
            </button>

            <button className={`palette-btn-base ${strokeStyleKey === "dotted" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setStrokeStyle("dotted")}>
                <Dotted className="palette-icon"/>
            </button>

        </div>
    </div>)
}
