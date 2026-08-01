import { nanoid } from "nanoid";
import { clearCanvas, getStrokeType, screenToWorld, worldToScreen } from "../globalFunctions";
import { useCurrentToolStore, useDraftShapeStore, useHistoryStore, useShapeStore, useToolOptionState, useTransformationToolStore } from "../state";
import { RoughCanvas } from "roughjs/bin/canvas";
import { strokeWidth as stroke, sloppiness as roughness , strokeStyle as strokeType, strokePalette, fillColorPalette} from "../theme";
import { DraftShape, Options, Shape, ToolEventHandlers } from "../types";


export function DiamondTool():ToolEventHandlers{
    let isDrawing = false;
    let worldStartX = 0, worldStartY = 0;
    let seed = 0;
    const {setDraftShape, clearDraftShape} = useDraftShapeStore.getState()
    const addShape = useShapeStore.getState().addShape
    let draftShape:DraftShape

    return {

        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true
            seed = Math.floor(Math.random() * 2 ** 31)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            worldStartX = worldX, worldStartY = worldY;
        },

        onMouseMove(e, canvas, ctx, rc) {
            if(!isDrawing) return
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const {strokeColor, fill, strokeWidth, strokeStyle, sloppiness, fillColor} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode
            draftShape = {
                type : "diamond",
                top : [worldStartX + (worldX- worldStartX)/2, worldStartY], 
                left: [worldStartX, worldStartY + ( worldY - worldStartY) /2],
                bottom: [worldStartX + (worldX- worldStartX) /2, worldStartY + (worldY - worldStartY)] ,
                right: [worldStartX + worldX- worldStartX, worldStartY + ( worldY - worldStartY)/2],
                seed,
                roughness: roughness[sloppiness],
                strokeWidth: stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle: strokeType[strokeStyle] ,
                fillColor: fillColorPalette[mode][fillColor],
                filltype: fill  
            }
            setDraftShape(draftShape)
            
        },

        onMouseUp(e, canvas, ctx, rc) {

            isDrawing = false
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const {strokeColor, fill, strokeWidth, strokeStyle, sloppiness, fillColor} = useToolOptionState.getState()
            console.log(strokeColor)
            const mode = useToolOptionState.getState().mode

            const finalShape:Shape = {
                id: nanoid(6),
                type: "diamond",
                top: [worldStartX + (worldX - worldStartX) / 2, worldStartY],
                right: [worldStartX + (worldX - worldStartX), worldStartY + (worldY - worldStartY) / 2],
                bottom: [worldStartX + (worldX - worldStartX) / 2, worldStartY + (worldY - worldStartY)],
                left: [worldStartX, worldStartY + (worldY - worldStartY) /2],
                seed,
                roughness: roughness[sloppiness],
                strokeWidth: stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle: strokeType[strokeStyle] ,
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

export function drawDiamond(shape:Shape | DraftShape, rc:RoughCanvas){
    if(!shape || shape.type !== "diamond") return

    const scale = useTransformationToolStore.getState().scale

    const top = worldToScreen(shape.top[0], shape.top[1])
    const right = worldToScreen(shape.right[0], shape.right[1])
    const bottom = worldToScreen(shape.bottom[0], shape.bottom[1])
    const left = worldToScreen(shape.left[0], shape.left[1])

    const options:Options = {
        seed: shape.seed,
        roughness: shape.roughness,
        strokeWidth: shape.strokeWidth * scale,
        stroke: shape.strokeColor,
        strokeLineDash: getStrokeType(shape.strokeStyle, scale),
    };

    if (shape.fillColor !== "none") {
        options.fill = shape.fillColor;
        options.fillStyle = shape.filltype;
    }

    rc.polygon([
        [top.screenX, top.screenY],
        [right.screenX, right.screenY],
        [bottom.screenX, bottom.screenY],
        [left.screenX, left.screenY]
    ], options)

}
