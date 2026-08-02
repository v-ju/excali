import { RoughCanvas } from "roughjs/bin/canvas";
import { useCurrentToolStore, useDraftShapeStore, useShapeStore, useTextEditorStore, useToolOptionState, useTransformationToolStore } from "./state";
import { reqRender } from "./globalFunctions";
import { shallow } from "zustand/shallow";
import { themes } from "./theme";

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let rc: RoughCanvas | null = null;
let txt: HTMLTextAreaElement | null = null;

export function initCanvasEngine(c: HTMLCanvasElement, context2D: CanvasRenderingContext2D, roughCanvas: RoughCanvas,){
    const unsubscribers: Array<() => void> = [];

    canvas = c;
    ctx = context2D;
    rc = roughCanvas;
    

    unsubscribers.push(useToolOptionState.subscribe(
        (state) => state.mode,
        (mode) => {useToolOptionState.getState().setTheme(themes[mode])},
        {equalityFn: shallow}
    ))

    unsubscribers.push(useTransformationToolStore.subscribe(
        (state) => [state.cameraX, state.cameraY, state.scale], 
        () => {reqRender()},
        {equalityFn: shallow}
    ))

    unsubscribers.push(useDraftShapeStore.subscribe(
        (state) => [state.draftShape],
        () => {reqRender()},
        {equalityFn: shallow}
    ))

    unsubscribers.push(useShapeStore.subscribe(
        (state) => [state.shapes],
        () => {reqRender()},
        {equalityFn: shallow}
    ))

    unsubscribers.push(useCurrentToolStore.subscribe(
        (state) => state.currentTool,
        (tool) => {
            if(tool === "selection"){
                c.style.cursor = "default"
            }else {
                c.style.cursor = "crosshair"
            }
        }
    ))

    unsubscribers.push(useTextEditorStore.subscribe(
        (state) => [state.isEditing, state.editingId, state.value],
        () => {reqRender()},
        { equalityFn: shallow }
    ));
    
    const tool = useCurrentToolStore.getState().currentTool
    if(tool !== "selection" ){
        canvas.style.cursor === "crosshair"
    }
    return {canvas, ctx, rc, txt}
}

export function getCanvas(){
    if(!canvas) throw new Error('Canvas not initialized');
    return canvas
}

export function getContext(){
    if(!ctx) throw new Error('Context not initialized');

    return ctx;
}

export function getRoughCanvas(){
    if(!rc) throw new Error('RoughCanvas not initialized');

    return rc;
}

// export function getText(){
//     if(!txt) throw new Error('FocusText ref not initialized');
    
//     return txt
// }

// function getState(){
//     const {cameraX, cameraY, scale} = useTransformationToolStore.getState()
//     const {shapes} = useShapeStore.getState()
    
//     return [cameraX, cameraY, scale, shapes]
// }