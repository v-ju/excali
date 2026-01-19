import { RoughCanvas } from "roughjs/bin/canvas"
import { nanoid } from "nanoid"
import { useShapeStore, useTextToolStore } from "./state"
import getStroke from "perfect-freehand"
import polygonClipping from 'polygon-clipping';

type Coordinate = {wx : number, wy : number} | {sx:number,sy:number} 

type TransformationProps = {
    x:number,
    y:number,
    offsetX:number,
    offsetY:number,
    zoom:number
}

export type ToolEventHandlers = {
    onMouseDown?: (e:MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas, focusText: () => void) => void
    onMouseMove?: (e:MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas,focusText: () => void) => void
    onMouseUp?: (e:MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas,focusText: () => void) => void
}

export type Tool = "selection" | "rect" | "ellipse" | "diamond" | "line" | "arrow" | "freeHand" | "text"

export type Shape = {
    id: string,
    type: "rect",
    x: number,
    y: number,
    width: number,
    height: number
} | {
    id: string,
    type: "ellipse",
    x: number,
    y: number,
    width: number,
    height: number   
} | {
    id: string,
    type: "diamond",
    top: Point,
    right: Point,
    bottom: Point,
    left: Point   
} | {
    id: string,
    type: "line",
    startPoint: Point,
    //midPoint: Point
    endPoint: Point,   
} | {
    id: string,
    type: "arrow",
    startPoint: Point,
    endPoint: Point,  
    upperArrowLine: [number,number,number,number],
    lowerArrowLine: [number,number,number,number]
} | {
    id: string,
    type: "freeHand",
    startPoint: Point,
    points: freeHandPoints,
    unifiedStrokes: string
} | {
    id: string,
    type: "text",
    x:number,
    y:number,
    text: string,
    width: number,
    height: number,
    fontSize: number,
    fontFamily: string,
    lineHeight: number
}


export type Point = [number, number]

type freeHandPoints = [number, number][]

function worldToScreen({x, y, offsetX, offsetY, zoom}: TransformationProps):Coordinate{
    let worldX = x, worldY = y;
    const sx = worldX * zoom + offsetX;
    const sy = worldY * zoom + offsetY

    return {sx, sy}
}

function screenToWorld({x, y, offsetX, offsetY, zoom}: TransformationProps):Coordinate{
    let screenX = x, screenY = y;
    const wx = screenX / zoom + offsetX;
    const wy = screenY / zoom + offsetY

    return {wx, wy}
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

export function drawRect():ToolEventHandlers{

    let isDrawing = false;
    let isPanning = false;
    let startScreenX = 0,startScreenY = 0;
    let draftedShape: Shape;
    const addShape = useShapeStore.getState().addShape

    return {
        onMouseDown(e, canvas, ctx,rc) {
            isDrawing = true
            startScreenX = e.clientX
            startScreenY = e.clientY

            console.log("start",startScreenX,startScreenY)
        },

        onMouseMove(e, canvas, ctx,rc) {
            if(isDrawing) {
                const width = e.clientX - startScreenX
                const height = e.clientY - startScreenY
                reqRender(canvas,ctx,rc)
                rc.rectangle(startScreenX, startScreenY, width, height, {strokeWidth : 1, stroke: "blue"})
                console.log("w/h",width,height)
            }
        },

        onMouseUp(e, canvas, ctx,rc) {
            isDrawing = false
            const width = e.clientX - startScreenX
            const height = e.clientY - startScreenY
            draftedShape = {
                id: nanoid(6),
                type : "rect",
                x: startScreenX,
                y: startScreenY,
                width,
                height
            }
            addShape(draftedShape)

        }
    }
}

export function drawEllipse():ToolEventHandlers{
    let isDrawing = false;
    let startScreenX = 0,startScreenY = 0, width = 0, height = 0, centerX = 0, centerY = 0;
    let draftedShape: Shape;
    const addShape = useShapeStore.getState().addShape
    return {
       onMouseDown(e, canvas, ctx, rc) {
           isDrawing = true;
           startScreenX = e.clientX;
           startScreenY = e.clientY;
       },

       onMouseMove(e, canvas, ctx, rc) {
            if(isDrawing){
                width = e.clientX - startScreenX;
                height = e.clientY - startScreenY;
                centerX = startScreenX + width /2;
                centerY = startScreenY + height/2;
                reqRender(canvas,ctx,rc)
                rc.ellipse(centerX, centerY, width, height,{strokeWidth : 1, stroke: "blue"})
            }  
       },

       onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false;
            const width = e.clientX - startScreenX;
            const height = e.clientY - startScreenY;
            centerX = startScreenX + width /2;
            centerY = startScreenY + height/2;
            draftedShape = {
                id: nanoid(6),
                type : "ellipse",
                x: centerX,
                y: centerY,
                width,
                height
            }
            addShape(draftedShape)

       },
    }
}

export function drawDiamond():ToolEventHandlers{
    let isDrawing = false;
    let startScreenX = 0,startScreenY = 0;
    let top :Point, right:Point, bottom:Point, left:Point ;
    let draftedShape:Shape;
    const addShape = useShapeStore.getState().addShape
    return {
        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true
            startScreenX = e.clientX
            startScreenY = e.clientY
        },

        onMouseMove(e, canvas, ctx, rc) {
            if(isDrawing){
                const width = e.clientX - startScreenX
                const height = e.clientY - startScreenY
                top = [startScreenX + width/2, startScreenY]
                right = [startScreenX + width, startScreenY + height/2]
                bottom = [startScreenX + width/2, startScreenY + height] 
                left = [startScreenX, startScreenY + height /2]
                reqRender(canvas,ctx,rc)
                rc.polygon([top, right, bottom, left])
                }
        },
        onMouseUp(e, canvas, ctx, rc) {

            isDrawing = false
            draftedShape = {
                id: nanoid(6),
                type : "diamond",
                top,
                right,
                bottom,
                left
            }
            addShape(draftedShape)
        },
    }
}

export function drawLine():ToolEventHandlers{
    let isDrawing = false;
    let startScreenX = 0,startScreenY = 0;
    let startPoint:Point, midPoint:Point, endPoint:Point;
    let draftedShape:Shape;
    const addShape = useShapeStore.getState().addShape

    return {

        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true
            startScreenX = e.clientX, startScreenY = e.clientY
        },

        onMouseMove(e, canvas, ctx, rc) {
           if(isDrawing){
           
            startPoint = [startScreenX, startScreenY]
            //midPoint = [(startScreenX + deltaX) / 2, (startScreenY + deltaY) / 2]
            endPoint = [e.clientX , e.clientY ]
            reqRender(canvas,ctx,rc)
            rc.linearPath([startPoint, endPoint])

           }
        },

        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false
            draftedShape = {
                id: nanoid(6),
                type: "line",
                startPoint,
                //midPoint,
                endPoint
            }
            addShape(draftedShape)
        }
    }
}

export function drawArrow():ToolEventHandlers{
    let isDrawing = false;
    let startScreenX = 0, startScreenY = 0, endScreenX = 0, endScreenY = 0;
    let startPoint:Point, endPoint:Point, upperArrowLine:[number, number, number, number], lowerArrowLine:[number, number, number, number];
    let draftedShape:Shape
    const addShape = useShapeStore.getState().addShape

    return {
        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true;
            startScreenX = e.clientX;
            startScreenY = e.clientY;
        },
        onMouseMove(e, canvas, ctx, rc) {
            if(isDrawing){
                endScreenX = e.clientX, endScreenY = e.clientY
                startPoint = [startScreenX, startScreenY]
                endPoint = [endScreenX, endScreenY]
                const angle = Math.atan2(e.clientY - startScreenY, e.clientX - startScreenX)
                const spread = Math.PI / 8
                upperArrowLine = [endScreenX, endScreenY , endScreenX - 20 * Math.cos(angle - spread), endScreenY - 20 * Math.sin(angle - spread)]
                lowerArrowLine = [endScreenX, endScreenY , endScreenX - 20 * Math.cos(angle + spread), endScreenY - 20 * Math.sin(angle + spread)]
                reqRender(canvas,ctx,rc)
                rc.linearPath([startPoint, endPoint])
                rc.line(upperArrowLine[0], upperArrowLine[1], upperArrowLine[2], upperArrowLine[3])
                rc.line(lowerArrowLine[0], lowerArrowLine[1], lowerArrowLine[2], lowerArrowLine[3])
            }
        },
        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false
            draftedShape = {
                id: nanoid(6),
                type: "arrow",
                startPoint,
                endPoint,
                upperArrowLine,
                lowerArrowLine
            }
            addShape(draftedShape)
        }
    }
}

function getUnifiedStrokes(arr:freeHandPoints){

    const strokePoints = getStroke(arr, {size: 8 ,thinning: 0 ,streamline: 0.5, smoothing: 0.5, easing: (t) => t, simulatePressure: true, last: true})

    const unified = polygonClipping.union([strokePoints as freeHandPoints])

    const unifiedStrokePath = unified.map(poly => 
        poly.map(ring => ring.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ')).join(' ') + ' Z').join(' ');

    return unifiedStrokePath
}

export function freeHand():ToolEventHandlers{
    let isDrawing = false;
    let pointsArray:freeHandPoints = [], unifiedStrokes:string 
    let startScreenX = 0, startScreenY = 0;
    let draftedShape:Shape;
    const addShape = useShapeStore.getState().addShape;

    return {

        onMouseDown(e, canvas, ctx, rc) {
            isDrawing = true;
            startScreenX = e.clientX,startScreenY = e.clientY
            pointsArray.push([startScreenX, startScreenY ])  
        },

        onMouseMove(e, canvas, ctx, rc) {
            if(isDrawing){
                const {clientX, clientY} = e
                pointsArray.push([clientX, clientY])
                reqRender(canvas,ctx,rc)
                  
                if(pointsArray.length > 1){
                    ctx.beginPath()
                    ctx.moveTo(startScreenX, startScreenY)
                    ctx.lineTo(startScreenX, startScreenY)
                    ctx.fill() 

                    unifiedStrokes = getUnifiedStrokes(pointsArray) 
    
                    rc.path(unifiedStrokes,{
                        fill: "pink",
                        fillStyle:"solid", 
                        stroke: "transparent",
                        roughness : 0,
                        strokeWidth: 0
                    })
                } 
            }
        },

        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false
           
            draftedShape = {
                id: nanoid(6),
                type: "freeHand",
                startPoint: [startScreenX, startScreenY],
                points: pointsArray,
                unifiedStrokes
            }
            addShape(draftedShape)
            pointsArray = []
        }
    }
}

export function text():ToolEventHandlers{
    const setIsTyping = useTextToolStore.getState().setIsTyping
    let startScreenX = 0, startScreenY = 0;
  

    return {
        onMouseDown(e, canvas, ctx, rc,focusText) {
            const isTyping = useTextToolStore.getState().isTyping
            if(isTyping) return
            setIsTyping(true)
             
            startScreenX = e.clientX , startScreenY = e.clientY 
            
            useTextToolStore.setState({startPoints : [startScreenX, startScreenY]})

        },
        onMouseMove(e, canvas, ctx, rc, focusText) {
            focusText()
            const isTyping = useTextToolStore.getState().isTyping
        },
       
        onMouseUp(e, canvas, ctx, rc,focusText) {
            focusText()    
        },
    }
}

let needsRender = false;

function clearCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas){
    // const triggerReRender = () => {
        const shapes = useShapeStore.getState().shapes
        ctx.clearRect(0,0,canvas.width, canvas.height)
        shapes.map((shape:Shape) => {
            switch (shape.type) {
                case "rect":
                    rc.rectangle(shape.x, shape.y, shape.width, shape.height,{roughness: 0.5, seed: 12345 ,strokeWidth : 1, stroke: "blue"})
                break;
                case "ellipse":
                    rc.ellipse(shape.x, shape.y, shape.width, shape.height,{strokeWidth : 1, stroke: "blue"})
                break;
                case "diamond":
                    rc.polygon([shape.top, shape.right, shape.bottom, shape.left])
                break;
                case "line":
                    rc.linearPath([shape.startPoint, shape.endPoint])
                break;
                case "arrow":
                    rc.linearPath([shape.startPoint, shape.endPoint])
                    rc.line(shape.upperArrowLine[0],shape.upperArrowLine[1],shape.upperArrowLine[2],shape.upperArrowLine[3])
                    rc.line(shape.lowerArrowLine[0],shape.lowerArrowLine[1],shape.lowerArrowLine[2],shape.lowerArrowLine[3])
                break;
                case "freeHand":
                    ctx.beginPath()
                    ctx.moveTo(shape.startPoint[0], shape.startPoint[1])
                    ctx.lineTo(shape.startPoint[0], shape.startPoint[1])
                    ctx.fill() 
                    rc.path(shape.unifiedStrokes,{
                        fill: "pink",
                        fillStyle:"solid", 
                        stroke: "transparent",
                        roughness : 0,
                        strokeWidth: 0
                    })
                break;
                case "text":
                    ctx.font = `${shape.fontSize}px ${shape.fontFamily}`
                    ctx.textAlign = "left";
                    ctx.textBaseline = "top";

                    const lines = shape.text.split("\n")
          
                    lines.forEach((line, i) => {
                        const x = shape.x
                        const y = shape.y + i * shape.lineHeight
                        ctx.fillText(line, x, y)
        
                    })
            } 
        // })
        // requestAnimationFrame(triggerReRender)
    })
    // requestAnimationFrame(triggerReRender)
}

export function reqRender(canvas:HTMLCanvasElement, ctx:CanvasRenderingContext2D, rc:RoughCanvas){

    if(needsRender) return;

    needsRender = true

    requestAnimationFrame(() => {
        needsRender = false
        clearCanvas(canvas, ctx, rc)
    })
}