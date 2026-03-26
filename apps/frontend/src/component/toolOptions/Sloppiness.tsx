import { LightSlop, MedSlop, ThickSlop } from "../../customSVGs"
import { useToolOptionState } from "../../utils/state"


export default function Sloppiness() {
    const currentSlop = useToolOptionState(state => state.sloppiness)
    const setSloppiness = useToolOptionState(state => state.setSloppiness)

  return (
    <div>
        <span className="text-xs font-light ml-1 dark:text-white">Sloppiness</span>
        <div className="flex *:mx-2 *:my-2">

            <button className={`palette-btn-base ${currentSlop === "light" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setSloppiness("light")}>
                <LightSlop className="palette-icon"/>
            </button>

            <button className={`palette-btn-base ${currentSlop === "med" ? "palette-btn-active" : "palette-btn-inactive"}`} onClick={() => setSloppiness("med")}>
                <MedSlop className="palette-icon"/>
            </button>

            <button className={`palette-btn-base ${currentSlop === "thick" ? "palette-btn-active" : "palette-btn-inactive"}`}
            onClick={() => setSloppiness("thick")}>
                <ThickSlop className="palette-icon"/>
            </button>

        </div>
    </div>)
}
