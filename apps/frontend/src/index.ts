
import rough from 'roughjs';
import { drawArrow, drawDiamond, drawEllipse, drawLine, drawRect, freeHand, handleSelection, text, Tool, ToolEventHandlers } from './utils/helpers';
import { useCurrentToolStore } from './utils/state';

const toolFunction:Record<Tool, ToolEventHandlers> = {
    "selection" : handleSelection(),
    "rect" : drawRect(),
    "ellipse" : drawEllipse(),
    "diamond" : drawDiamond(),
    "line" : drawLine(),
    "arrow" : drawArrow(),
    "freeHand" : freeHand(),
    "text" : text()
    
}

export function initDraw(canvas:HTMLCanvasElement, focusText: () => void){
    const rc = rough.canvas(canvas)
    const ctx = canvas.getContext("2d")
    if(!ctx)return
    

    
    canvas.addEventListener("mousedown", (e) => {
        const currentTool  = useCurrentToolStore.getState().currentTool
        
        toolFunction[currentTool].onMouseDown!(e,canvas,ctx,rc,focusText)
    })

    canvas.addEventListener("mousemove", (e) => {
        const currentTool  = useCurrentToolStore.getState().currentTool
        toolFunction[currentTool].onMouseMove!(e,canvas,ctx,rc,focusText)
    })

    canvas.addEventListener("mouseup", (e) => {
        const currentTool  = useCurrentToolStore.getState().currentTool
        toolFunction[currentTool].onMouseUp!(e,canvas,ctx,rc,focusText)
    })
}