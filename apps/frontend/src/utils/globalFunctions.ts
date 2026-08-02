import { useDraftShapeStore, useHistoryStore, useShapeStore, useTextEditorStore, useTransformationToolStore } from "./state"
import { getCanvas, getContext, getRoughCanvas } from "./canvasEngine";
import { drawRect } from "./helpers/rectTool";
import { drawEllipse } from "./helpers/ellipseTool";
import { drawDiamond } from "./helpers/diamondTool";
import { drawLine } from "./helpers/lineTool";
import { drawFreeHand } from "./helpers/freeDrawTool";
import { drawArrow } from "./helpers/arrowTool";
import { Shape } from "./types";
import { drawText } from "../component/TextArea";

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

export function getStrokeType(stroke:string, scale:number){
    if(stroke === "solid"){
        return []
    }else if(stroke === "dashed"){
        return [10 * scale, 6 * scale]
    } else return [1 * scale, 6 * scale]
}

let needsRender = false;

export function clearCanvas(){
    const canvas = getCanvas();
    const ctx = getContext();
    const rc = getRoughCanvas();
    const {isEditing, x, y } = useTextEditorStore.getState()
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

export function persistCanvas( shapes: Shape[], scale:number, cameraX: number, cameraY: number){

    const data = { shapes, scale, cameraX, cameraY, savedAt: Date.now() }

    localStorage.setItem("canvas", JSON.stringify(data));
}

const TWO_WEEK = 14 * 24 * 60 * 60 * 1000;

export function getPersistedCanvas(){
    const saved = localStorage.getItem("canvas")

    if(!saved) return

    const data = JSON.parse(saved)

    if (Date.now() - data.savedAt > TWO_WEEK) {
        localStorage.removeItem("canvas");
        return;
    }

    useShapeStore.setState({
        shapes: data.shapes
    })

    useTransformationToolStore.setState({ scale: data.scale, cameraX: data.cameraX, cameraY: data.cameraY })

    useHistoryStore.setState({
        history: [{
            shapes: structuredClone(data.shapes),
            scale: data.scale,
            cameraX: data.cameraX,
            cameraY: data.cameraY,
        }],
        currentIndex: 0,
    });
    
}

let viewportTimer: ReturnType<typeof setTimeout> | null = null;

export function scheduleViewportSnapshot() {
    if (viewportTimer) {
        clearTimeout(viewportTimer);
    }

    viewportTimer = setTimeout(() => {
        useHistoryStore.getState().pushSnapshot();
    }, 250);
}