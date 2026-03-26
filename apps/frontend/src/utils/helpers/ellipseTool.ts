import { nanoid } from "nanoid";
import { screenToWorld, worldToScreen } from "../globalFunctions";
import { useDraftShapeStore, useShapeStore, useTransformationToolStore } from "../state";
import { DraftShape, Shape, ToolEventHandlers } from "../types";
import { RoughCanvas } from "roughjs/bin/canvas";
import rough from 'roughjs'

export function EllipseTool():ToolEventHandlers{
    let isDrawing = false;
    let worldStartX = 0, worldStartY = 0
    const {setDraftShape, clearDraftShape} = useDraftShapeStore.getState()
    const addShape = useShapeStore.getState().addShape
    let seed = 0;
    let draftShape:DraftShape
    return {
       onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true;
            seed = Math.floor(Math.random() * 2 ** 31)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            worldStartX = worldX, worldStartY = worldY
       },

       onMouseMove(e, canvas, ctx, rc) {
            if(!isDrawing) return
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)           

            draftShape = {
                type: "ellipse",
                worldStartX,
                worldStartY,
                centerX: worldStartX + (worldX - worldStartX) / 2,
                centerY: worldStartY + (worldY - worldStartY) / 2,
                width: worldX - worldStartX,
                height: worldY - worldStartY,
                seed,
                roughness: 0.5,
                strokeWidth: 1,
                strokeColor: "black"
            }
            setDraftShape(draftShape)
            
       },

       onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false;
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
 
            const finalShape:Shape = {
                id: nanoid(6),
                type : "ellipse",
                worldStartX,
                worldStartY,
                centerX: worldStartX + (worldX - worldStartX) / 2,
                centerY: worldStartY + (worldY - worldStartY) / 2,
                width: worldX - worldStartX,
                height: worldY - worldStartY,
                seed,
                roughness: 0.5,
                strokeWidth: 1,
                strokeColor: "black"
            }
            addShape(finalShape)
            clearDraftShape()
           
       },
    }
}

export function drawEllipse(shape:Shape | DraftShape, rc:RoughCanvas){
    if(!shape || shape.type !== "ellipse") return
    const scale = useTransformationToolStore.getState().scale
    const generator = rough.generator()
    const {screenX, screenY} = worldToScreen(shape.centerX, shape.centerY)
    const drawable = generator.ellipse(screenX , screenY, shape.width * scale, shape.height * scale, {seed: shape.seed, 
        roughness: shape.roughness, 
        strokeWidth: shape.strokeWidth * scale,
        stroke: shape.strokeColor
    })
    rc.draw(drawable)
}