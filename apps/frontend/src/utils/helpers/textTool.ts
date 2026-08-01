import { screenToWorld } from "../globalFunctions";
import { useCurrentToolStore, useTextEditorStore, useToolOptionState } from "../state";
import { strokePalette } from "../theme";
import { ToolEventHandlers } from "../types";
import { findTextAt } from "./selectionTool";

export function TextTool():ToolEventHandlers{

    return {
        onMouseDown(e, canvas, ctx, rc) {
            const editor = useTextEditorStore.getState();
            const {strokeColor} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode

            const currentColor = strokePalette[mode][strokeColor]
            if (editor.isEditing) return;

            const { worldX, worldY } = screenToWorld(e.clientX, e.clientY);

            const text = findTextAt(worldX, worldY);

            if(text) return
            
            editor.createText(worldX, worldY, currentColor);    
            useCurrentToolStore.getState().setTool("selection")   
        },
        onMouseMove(e, canvas, ctx, rc) {

        },
       
        onMouseUp(e, canvas, ctx, rc) {
            
        },
    }
}

