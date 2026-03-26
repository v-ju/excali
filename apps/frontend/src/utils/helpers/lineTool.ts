import { nanoid } from "nanoid";
import { screenToWorld, worldToScreen } from "../globalFunctions";
import { useDraftShapeStore, useShapeStore, useTransformationToolStore } from "../state";
import { DraftShape, Shape, ToolEventHandlers } from "../types";
import { RoughCanvas } from "roughjs/bin/canvas";
import rough from 'roughjs'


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

            draftShape = {
                type: "line",
                startPoint: [worldStartX, worldStartY],
                endPoint: [worldX , worldY],
                seed,
                roughness: 0.5,
                strokeWidth: 1,
                strokeColor: "black"       
            }

            setDraftShape(draftShape)
            
        },

        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)

            const finalShape:Shape = {
                id: nanoid(6),
                type: "line",
                startPoint: [worldStartX, worldStartY],
                endPoint: [worldX, worldY],
                seed,
                roughness: 0.5,
                strokeWidth: 1,
                strokeColor: "black"      
            }

            addShape(finalShape)
            clearDraftShape()
        }
    }
}

export function drawLine(shape:Shape | DraftShape, rc: RoughCanvas){
    if(!shape || shape.type !== "line") return
    const generator = rough.generator()
    const startPointScreen = worldToScreen(shape.startPoint[0], shape.startPoint[1])
    const endPointScreen = worldToScreen(shape.endPoint[0], shape.endPoint[1])
    const scale = useTransformationToolStore.getState().scale

    const drawable = generator.linearPath([
        [startPointScreen.screenX , startPointScreen.screenY ],
        [endPointScreen.screenX , endPointScreen.screenY ]
    ],{seed: shape.seed, 
        roughness: shape.roughness, 
        strokeWidth: shape.strokeWidth * scale,
        stroke: shape.strokeColor
    })
    
    rc.draw(drawable)
}