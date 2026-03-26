import { nanoid } from "nanoid";
import { screenToWorld, worldToScreen } from "../globalFunctions";
import { useDraftShapeStore, useShapeStore, useTransformationToolStore } from "../state";
import { DraftShape, freeHandPoints, Shape, ToolEventHandlers } from "../types";
import { RoughCanvas } from "roughjs/bin/canvas";
import rough from 'roughjs'
import getStroke from "perfect-freehand";
import polygonClipping from 'polygon-clipping';


function getUnifiedStrokes(arr:freeHandPoints, scale:number){

    const strokePoints = getStroke(arr, {size: 6 * scale ,thinning: 0 ,streamline: 0.5, smoothing: 0.5, easing: (t) => t, simulatePressure: true, last: true})

    const unified = polygonClipping.union([strokePoints as freeHandPoints])

    const unifiedStrokePath = unified.map(poly => 
        poly.map(ring => ring.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ')).join(' ') + ' Z').join(' ');

    return unifiedStrokePath
}

export function FreeDrawTool():ToolEventHandlers{

    let isDrawing = false;
    let pointsArray:freeHandPoints = [], unifiedStrokes:string 
    let worldStartX = 0, worldStartY = 0;
    let seed = 0;
    let draftShape:DraftShape
    const {setDraftShape, clearDraftShape} = useDraftShapeStore.getState()
    const addShape = useShapeStore.getState().addShape;
    const scale = useTransformationToolStore.getState().scale
    return {

        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true;
            seed = Math.floor(Math.random() * 2 ** 31)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
            worldStartX = worldX, worldStartY = worldY
            pointsArray.push([worldX, worldY ])  
        },

        onMouseMove(e, canvas, ctx, rc) {
            if(!isDrawing) return 

            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
    
            pointsArray.push([worldX, worldY])
                
            if(pointsArray.length > 1){
                ctx.beginPath()
                ctx.moveTo(worldX, worldY)
                ctx.lineTo(worldX, worldY)
                ctx.fill() 
                unifiedStrokes = getUnifiedStrokes(pointsArray, scale) 
            }

            draftShape = {
                type: "freeHand",
                startPoint:[worldStartX, worldStartY],
                points:pointsArray,
                unifiedStrokes,
                fill: "pink",
                fillStyle:"solid", 
                stroke: "transparent",
                roughness: 0,
                strokeWidth : 0.1,
                seed
            }
            setDraftShape(draftShape)
        },

        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false

            const finalShape:Shape = {
                id: nanoid(6),
                type: "freeHand",
                startPoint: [worldStartX, worldStartY],
                points: pointsArray,
                unifiedStrokes,
                fill: "pink",
                fillStyle:"solid", 
                stroke: "transparent",
                roughness: 0,
                strokeWidth : 0.1,
                seed
            }
            addShape(finalShape)
            clearDraftShape()
            pointsArray = []
        }
    }
}

export function drawFreeHand(shape: Shape | DraftShape, rc:RoughCanvas){
    if(!shape || shape.type !== "freeHand") return
    const pointsArray = shape.points
    const generator = rough.generator()
    let screenPointsArray:freeHandPoints = [];
    const scale = useTransformationToolStore.getState().scale
    
    pointsArray.forEach((pointArray) => {
        const {screenX, screenY} = worldToScreen(pointArray[0], pointArray[1])
        screenPointsArray.push([screenX , screenY])
    })

    const unifiedStrokes = getUnifiedStrokes(screenPointsArray, scale)

    const drawable = generator.path(unifiedStrokes, {fill: shape.fill,
        fillStyle:shape.fillStyle, 
        stroke: shape.stroke,
        roughness: shape.roughness,
        strokeWidth : shape.strokeWidth ,
        seed: shape.seed}
    )

    rc.draw(drawable)
}