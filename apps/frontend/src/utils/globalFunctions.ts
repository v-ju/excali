import { nanoid } from "nanoid"
import { useDraftShapeStore, useShapeStore, useTextToolStore, useTransformationToolStore } from "./state"
import getStroke from "perfect-freehand"

import rough from 'roughjs'
import { getCanvas, getContext, getRoughCanvas, getText } from "./canvasEngine";
import { DraftShape, freeHandPoints, Point, Shape, ToolEventHandlers } from "./types";
import { RoughCanvas } from "roughjs/bin/canvas";
import { drawRect } from "./helpers/rectTool";
import { drawEllipse } from "./helpers/ellipseTool";
import { drawDiamond } from "./helpers/diamondTool";
import { drawLine } from "./helpers/lineTool";
import { drawFreeHand } from "./helpers/freeDrawTool";
import { drawArrow } from "./helpers/arrowTool";
import { drawText } from "./helpers/textTool";

let draftShape: DraftShape| null = null;  

export function worldToScreen(x:number, y:number){
    const {cameraX, cameraY, scale} = useTransformationToolStore.getState();
    const screenX = (x - cameraX) * scale;
    const screenY = (y - cameraY) * scale;
    return {screenX, screenY}
}
export function screenToWorld(x:number, y:number){
    const {cameraX, cameraY, scale} = useTransformationToolStore.getState();
    const worldX = (x / scale) + cameraX;
    const worldY = (y / scale) + cameraY;

    return {worldX, worldY}
}

export function zoomIn(){

    const {screenCenterX, screenCenterY,scale, maxScale, transformCameraandScale} = useTransformationToolStore.getState()

    const {worldX, worldY} = screenToWorld(screenCenterX, screenCenterY)

    const zoomFactor = 0.1
    const newScale = scale + zoomFactor
    if(newScale > maxScale)return;

    const newCameraX = worldX - screenCenterX / newScale

    const newCameraY = worldY - screenCenterY / newScale
    
    transformCameraandScale(newCameraX, newCameraY , newScale)
}

export function zoomOut(){
    const {screenCenterX, screenCenterY, scale, minScale, transformCameraandScale} = useTransformationToolStore.getState() 
    
    const {worldX, worldY} = screenToWorld(screenCenterX, screenCenterY)

    const zoomFactor = 0.1
    const newScale =  scale - zoomFactor
    if(newScale < minScale) return

    const newCameraX = worldX - screenCenterX / newScale

    const newCameraY = worldY - screenCenterY / newScale

    transformCameraandScale(newCameraX, newCameraY , newScale)
}

export function handleSelection():ToolEventHandlers{
    return {
       onMouseDown(e, canvas, ctx, rc) {
           
       },
       onMouseMove(e, canvas, ctx, rc) {
           
       },
       onMouseUp(e, canvas, ctx, rc) {
           
       },
    }
}

let needsRender = false;

function clearCanvas(){
    const canvas = getCanvas();
    const ctx = getContext();
    const rc = getRoughCanvas();
    const {isTyping, startPoints } = useTextToolStore.getState()
    const shapes = useShapeStore.getState().shapes
    const draftShape = useDraftShapeStore.getState().draftShape
    ctx.clearRect(0,0,canvas.width, canvas.height)


    shapes.map((shape:Shape) => {

        switch (shape.type) {
            case "rect":
                drawRect(shape, rc)
            break;
            case "ellipse":
                drawEllipse(shape, rc)
            break;
            case "diamond":
                drawDiamond(shape, rc)
            break;
            case "line":
                drawLine(shape, rc)
            break;
            case "freeHand":
                drawFreeHand(shape, rc)
            break;
            case "arrow":
                drawArrow(shape, rc)
            break;
            case "text":
                drawText(shape, ctx )
            break;
        } 
    })

    if(isTyping){
        const text = getText()
        const {screenX, screenY} = worldToScreen(startPoints[0], startPoints[1])
        text.style.left = `${screenX}px`
        text.style.top = `${screenY}px`
    }

    if(draftShape){
        switch (draftShape.type) {
            case "rect":
            drawRect(draftShape, rc)
            break;
            case "ellipse":
                drawEllipse(draftShape, rc)
            break;
            case "diamond":
                drawDiamond(draftShape, rc)
            break;
            case "line":
                drawLine(draftShape, rc)
            break;
            case "freeHand":
                drawFreeHand(draftShape, rc)
            break;
            case "arrow":
                drawArrow(draftShape, rc)
            break;
        }
    }   
}

export function reqRender(){

    if(needsRender) return;

    needsRender = true

    requestAnimationFrame(() => {
        needsRender = false
        clearCanvas()
    })
}