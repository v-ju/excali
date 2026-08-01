import { nanoid } from "nanoid";
import { clearCanvas, getStrokeType, screenToWorld, worldToScreen } from "../globalFunctions";
import { useCurrentToolStore, useDraftShapeStore, useHistoryStore, useShapeStore, useToolOptionState, useTransformationToolStore } from "../state";
import { RoughCanvas } from "roughjs/bin/canvas";
import { DraftShape, Options, Shape, ToolEventHandlers } from "../types";
import { strokeWidth as stroke, sloppiness as roughness , strokeStyle as strokeType, strokePalette} from "../theme";

export function LineTool():ToolEventHandlers{
    let isDrawing = false;
    let worldStartX = 0, worldStartY = 0;
    let seed = 0;
    let draftShape:DraftShape;

    const {setDraftShape, clearDraftShape} = useDraftShapeStore.getState()
    const addShape = useShapeStore.getState().addShape

    return {
        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true
            seed = Math.floor(Math.random() * 2 ** 31)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            worldStartX = worldX, worldStartY = worldY
        },

        onMouseMove(e, canvas, ctx, rc) {
            if(!isDrawing) return
            
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const {strokeColor, strokeWidth, strokeStyle, sloppiness} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode

            draftShape = {
                type: "line",
                startPoint: [worldStartX, worldStartY],
                endPoint: [worldX , worldY],
                seed,
                roughness: roughness[sloppiness],
                strokeWidth: stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle:  strokeType[strokeStyle]       
            }

            setDraftShape(draftShape)
            
        },

        onMouseUp(e, canvas, ctx, rc) {

            isDrawing = false
            
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const {strokeColor, strokeWidth, strokeStyle, sloppiness} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode

            const finalShape:Shape = {
                id: nanoid(6),
                type: "line",
                startPoint: [worldStartX, worldStartY],
                endPoint: [worldX, worldY],
                seed,
                roughness: roughness[sloppiness],
                strokeWidth: stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle:  strokeType[strokeStyle]      
            }

            clearCanvas()
            addShape(finalShape)
            clearDraftShape()
            useCurrentToolStore.getState().setTool("selection")
            useHistoryStore.getState().pushSnapshot();
        }
    }
}

export function drawLine(shape:Shape | DraftShape, rc: RoughCanvas){
    if(!shape || shape.type !== "line") return
    const startPointScreen = worldToScreen(shape.startPoint[0], shape.startPoint[1])
    const endPointScreen = worldToScreen(shape.endPoint[0], shape.endPoint[1])
    const scale = useTransformationToolStore.getState().scale
    const options:Options = {
        seed: shape.seed,
        roughness: shape.roughness,
        strokeWidth: shape.strokeWidth * scale,
        stroke: shape.strokeColor,
        strokeLineDash: getStrokeType(shape.strokeStyle, scale),
    };

    rc.linearPath([
        [startPointScreen.screenX , startPointScreen.screenY ],
        [endPointScreen.screenX , endPointScreen.screenY ]
    ], options)
    
}