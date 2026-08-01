import { nanoid } from "nanoid";
import { clearCanvas, getStrokeType, screenToWorld, worldToScreen } from "../globalFunctions";
import { useDraftShapeStore, useHistoryStore, useShapeStore, useToolOptionState, useTransformationToolStore } from "../state";
import { RoughCanvas } from "roughjs/bin/canvas";
import rough from 'roughjs'
import { DraftShape, Options, Point, Shape, ToolEventHandlers } from "../types";
import { strokeWidth as stroke, sloppiness as roughness , strokeStyle as strokeType, strokePalette} from "../theme";

export function ArrowTool():ToolEventHandlers{
    let isDrawing = false;
    let startPoint:Point, angle = 0, spread = 0
    let seed = 0;
    let draftShape:DraftShape
    const {setDraftShape, clearDraftShape} = useDraftShapeStore.getState()
    const addShape = useShapeStore.getState().addShape

    return {

        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true;
            seed = Math.floor(Math.random() * 2 ** 31)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            startPoint = [worldX, worldY]
        },

        onMouseMove(e, canvas, ctx, rc) {

            if(!isDrawing) return 
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const endPoint:Point = [worldX, worldY]
            const deltaX = endPoint[0] - startPoint[0], deltaY = endPoint[1] - startPoint[1]
            angle = Math.atan2(deltaY, deltaX )
            spread = Math.PI / 8
            
            const shaftLength = Math.sqrt((deltaX * deltaX) + (deltaY * deltaY))
            const headLength = Math.min(20, shaftLength * 0.5)
            
            const {strokeColor, fill, strokeWidth, strokeStyle, sloppiness, fillColor} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode

            draftShape = {
                type: "arrow",
                startPoint,
                endPoint,
                headLength,
                angle,
                spread,
                seed,
                roughness: roughness[sloppiness],
                strokeWidth : stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle: strokeType[strokeStyle],
            }
            setDraftShape(draftShape)
        },
        
        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            const endPoint:Point = [worldX, worldY]
            const deltaX = endPoint[0] - startPoint[0], deltaY = endPoint[1] - startPoint[1]
            const shaftLength = Math.sqrt((deltaX * deltaX) + (deltaY * deltaY))
            const headLength = Math.min(20, shaftLength * 0.5)
            
            const {strokeColor, fill, strokeWidth, strokeStyle, sloppiness, fillColor} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode

            const finalShape:Shape = {
                id:nanoid(6),
                type: "arrow",
                startPoint,
                endPoint,
                headLength,
                angle,
                spread,
                seed,
                roughness: roughness[sloppiness],
                strokeWidth : stroke[strokeWidth],
                strokeColor: strokePalette[mode][strokeColor],
                strokeStyle: strokeType[strokeStyle],
            }
            clearCanvas()
            addShape(finalShape)
            clearDraftShape()
            useHistoryStore.getState().pushSnapshot();
        }
    }
}

export function drawArrow(shape:Shape | DraftShape, rc: RoughCanvas){
    if(!shape || shape.type !== "arrow") return
    const generator = rough.generator();
    
    const screenStartPoint = worldToScreen(shape.startPoint[0], shape.startPoint[1]);

    const screenEndPoint = worldToScreen(shape.endPoint[0], shape.endPoint[1])

    const scale = useTransformationToolStore.getState().scale
    
    const options:Options = {
        seed: shape.seed,
        roughness: shape.roughness,
        strokeWidth: shape.strokeWidth * scale,
        stroke: shape.strokeColor,
        strokeLineDash: getStrokeType(shape.strokeStyle, scale),
    };

    const shaft = generator.linearPath([
        [screenStartPoint.screenX , screenStartPoint.screenY ], 
        [screenEndPoint.screenX , screenEndPoint.screenY ]
    ], options)

    const upperArrowScreen = generator.line(screenEndPoint.screenX, screenEndPoint.screenY, screenEndPoint.screenX - (shape.headLength * scale) * Math.cos(shape.angle - shape.spread), screenEndPoint.screenY - (shape.headLength * scale) * Math.sin(shape.angle - shape.spread), options)

    const lowerArrowScreen = generator.line(screenEndPoint.screenX, screenEndPoint.screenY, 
    screenEndPoint.screenX - (shape.headLength * scale) * Math.cos(shape.angle + shape.spread), screenEndPoint.screenY - (shape.headLength * scale) * Math.sin(shape.angle + shape.spread), options )

    const drawables = [shaft, upperArrowScreen, lowerArrowScreen]

    drawables.forEach((drawable) => {
        rc.draw(drawable)
    })
}