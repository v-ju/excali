import { nanoid } from "nanoid";
import { clearCanvas, getStrokeType, screenToWorld, worldToScreen } from "../globalFunctions";
import { useDraftShapeStore, useShapeStore, useToolOptionState, useTransformationToolStore, useCurrentToolStore, useHistoryStore } from "../state";

import { RoughCanvas } from "roughjs/bin/canvas";
import { strokeWidth as stroke, sloppiness as roughness , strokeStyle as strokeType, strokePalette, fillColorPalette} from "../theme";
import { DraftShape, Options, Shape, ToolEventHandlers } from "../types";


export function RectTool():ToolEventHandlers{

    let isDrawing = false;
    let worldStartX = 0, worldStartY = 0;
    const {setDraftShape, clearDraftShape} = useDraftShapeStore.getState()
    const addShape = useShapeStore.getState().addShape
    let seed = 0;
    let draftShape:DraftShape;

    return {

        onMouseDown(e, canvas, ctx,rc) {
            isDrawing = true
            seed = Math.floor(Math.random() * 2 ** 31)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            worldStartX = worldX, worldStartY = worldY
        },

        onMouseMove(e, canvas, ctx,rc) {
            if(!isDrawing) return
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const {strokeColor, fill, strokeWidth, strokeStyle, sloppiness, fillColor} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode

            draftShape = {
                type: "rect",
                x: worldStartX,
                y: worldStartY,
                width: worldX - worldStartX,
                height: worldY - worldStartY,
                seed,
                roughness: roughness[sloppiness],
                strokeWidth : stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle: strokeType[strokeStyle],
                fillColor: fillColorPalette[mode][fillColor],
                filltype: fill
            }
            setDraftShape(draftShape)

        },

        onMouseUp(e, canvas, ctx,rc) {
            isDrawing = false
            
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)

            const {strokeColor, fill, strokeWidth, strokeStyle, sloppiness, fillColor} = useToolOptionState.getState()

            const mode = useToolOptionState.getState().mode
           
            const finalShape:Shape = {
                id: nanoid(6),
                x:worldStartX,
                y:worldStartY,
                type : "rect",
                width : worldX - worldStartX,
                height: worldY - worldStartY ,
                seed,
                roughness: roughness[sloppiness],
                strokeWidth : stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle: strokeType[strokeStyle],
                fillColor: fillColorPalette[mode][fillColor],
                filltype: fill
            }
            clearCanvas()
            addShape(finalShape)
            clearDraftShape()
            useCurrentToolStore.getState().setTool("selection")
            useHistoryStore.getState().pushSnapshot();
        }

    }

    
}

export function drawRect(shape:Shape | DraftShape, rc:RoughCanvas){
    if(!shape || shape.type !== "rect") return
    
    const scale = useTransformationToolStore.getState().scale;
    const {screenX, screenY} = worldToScreen(shape.x, shape.y);

    const options:Options = {
        seed: shape.seed,
        roughness: shape.roughness,
        strokeWidth: shape.strokeWidth * scale,
        stroke: shape.strokeColor,
        strokeLineDash: getStrokeType(shape.strokeStyle, scale),
    };

    if (shape.fillColor != "none") {
        options.fill = shape.fillColor;
        options.fillStyle = shape.filltype;
    }

    rc.rectangle(screenX, screenY, shape.width * scale, shape.height * scale, options)

}