
import { scheduleViewportSnapshot, screenToWorld } from './utils/globalFunctions';
import { useCurrentToolStore, useHistoryStore, useShapeStore, useTransformationToolStore } from './utils/state';
import { getCanvas, getContext, getRoughCanvas } from './utils/canvasEngine';
import { RectTool } from './utils/helpers/rectTool';
import { EllipseTool } from './utils/helpers/ellipseTool';
import { DiamondTool } from './utils/helpers/diamondTool';
import { LineTool } from './utils/helpers/lineTool';
import { ArrowTool } from './utils/helpers/arrowTool';
import { FreeDrawTool } from './utils/helpers/freeDrawTool';
import { TextTool } from './utils/helpers/textTool';
import { Tool, ToolEventHandlers } from './utils/types';
import {  handleDoubleClick, SelectionTool } from './utils/helpers/selectionTool';
import { EraserTool } from './utils/helpers/eraserTool';

const toolFunction:Record<Tool, ToolEventHandlers> = {
    "selection" : SelectionTool(),
    "rect" : RectTool(),
    "ellipse" : EllipseTool(),
    "diamond" : DiamondTool(),
    "line" : LineTool(),
    "arrow" : ArrowTool(),
    "freeHand" : FreeDrawTool(),
    "text" : TextTool(),
    "eraser" : EraserTool()
}

export function initDraw(){
    
    const canvas = getCanvas()
    const ctx = getContext()
    const rc = getRoughCanvas()
    
    canvas.addEventListener("wheel", (e) => {
        const panSensitivity = 0.7
        const zoomSpeed = 0.01

        if(e.ctrlKey){
            e.preventDefault();
            
            const bounds = canvas.getBoundingClientRect()
            const mouseX = e.clientX - bounds.left;
            const mouseY = e.clientY - bounds.top;

            const {scale,minScale, maxScale, transformCameraandScale } = useTransformationToolStore.getState();
            
            const {worldX, worldY} = screenToWorld(mouseX, mouseY);

            const zoomScale = Math.exp(-e.deltaY * zoomSpeed)
            const factor = scale * zoomScale
            const newScale = Math.min(Math.max(minScale, factor), maxScale)
            const newCameraX = worldX - mouseX / newScale 
            const newCameraY = worldY - mouseY / newScale 
    
            transformCameraandScale(newCameraX, newCameraY , newScale)

        }else{
            e.preventDefault();
            const { cameraX, cameraY, scale,transformCamera } = useTransformationToolStore.getState();
            const panX = e.deltaX / scale * panSensitivity, panY = e.deltaY / scale * panSensitivity;
            transformCamera(cameraX+panX, cameraY+panY)
        }

        scheduleViewportSnapshot();
    },{passive: false})

    canvas.addEventListener("dblclick", handleDoubleClick);

    canvas.addEventListener("mousedown", (e) => {
        const currentTool  = useCurrentToolStore.getState().currentTool
        
        toolFunction[currentTool].onMouseDown(e,canvas,ctx,rc)
    })

    canvas.addEventListener("mousemove", (e) => {
        const currentTool  = useCurrentToolStore.getState().currentTool
        toolFunction[currentTool].onMouseMove(e,canvas,ctx,rc)
    })

    canvas.addEventListener("mouseup", (e) => {
        const currentTool  = useCurrentToolStore.getState().currentTool
        toolFunction[currentTool].onMouseUp(e,canvas,ctx,rc)
    })
}