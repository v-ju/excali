import { useHistoryStore, useShapeStore } from "../state";
import { ToolEventHandlers } from "../types";
import { getElementAtPosition } from "./selectionTool";

export function EraserTool():ToolEventHandlers{
    let isErasing = false
    return {
        onMouseDown(e, canvas, ctx, rc) {
            console.log("mousedown");
            
            isErasing = true
            eraseShape(e.clientX, e.clientY)
        },
        onMouseMove(e, canvas, ctx, rc) {
            if(!isErasing) return
            eraseShape(e.clientX, e.clientY)
        },
        onMouseUp(e, canvas, ctx, rc) {
            isErasing = false
            useHistoryStore.getState().pushSnapshot();
        },
    }
}

function eraseShape(screenX:number, screenY:number){
    const shape = getElementAtPosition(screenX, screenY)
    if(!shape) return
    useShapeStore.getState().removeShape(shape.id)
}