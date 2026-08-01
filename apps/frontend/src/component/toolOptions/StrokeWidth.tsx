import { MedStroke, ThickStroke, ThinStroke } from "../../customSVGs"
import { useToolOptionState } from "../../utils/state"

export default function StrokeWidth() {
    const mode = useToolOptionState(state => state.mode)
    const strokeKey = useToolOptionState(state => state.strokeWidth)
    const setStrokeWidth = useToolOptionState(state => state.setStrokeWidth)
    
  return <div>
    <span className="text-xs font-light ml-1 dark:text-white">Stroke Width</span>
    <div className="flex *:mx-1 *:my-1">
        <button className={`palette-btn-base ${strokeKey === "thin" ? "palette-btn-active" : "palette-btn-inactive "}`} onClick={() => setStrokeWidth("thin")}>
            <ThinStroke className="palette-icon"/>
        </button>
        <button className={`palette-btn-base ${strokeKey === "med" ? "palette-btn-active" : "palette-btn-inactive "}`} onClick={() => setStrokeWidth("med")}>
            <MedStroke className="palette-icon"/>
        </button>
        <button className={`palette-btn-base ${strokeKey === "thick" ? "palette-btn-active" : "palette-btn-inactive "}`} onClick={() => setStrokeWidth("thick")}>
            <ThickStroke className="palette-icon"/>
        </button>
    </div>
  </div>
}
