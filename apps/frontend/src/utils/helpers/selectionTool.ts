import { getCanvas } from "../canvasEngine";
import { screenToWorld } from "../globalFunctions";
import { useDragStore, useHistoryStore, useShapeStore, useTextEditorStore, useTransformationToolStore } from "../state";
import { Point, Shape, ToolEventHandlers } from "../types";

export function SelectionTool():ToolEventHandlers{
    return {
        onMouseDown(e, canvas, ctx, rc) {
            const mouseX = e.clientX
            const mouseY = e.clientY
            const shape = getElementAtPosition(mouseX, mouseY)
            if (!shape) return
            const {worldX, worldY} = screenToWorld(mouseX, mouseY);
            const startDrag = useDragStore.getState().startDrag

            startDrag(shape.id, [worldX, worldY], shape)
                    
        },
        onMouseMove(e, canvas, ctx, rc) {
            const drag = useDragStore.getState().active;
            if (!drag) return;
            const mouseX = e.clientX
            const mouseY = e.clientY
            const {worldX, worldY} = screenToWorld(mouseX, mouseY);
            const dx = worldX - drag.startMouse[0];
            const dy = worldY - drag.startMouse[1];

            useShapeStore.getState().updateShape(
                drag.shapeId,
                () => moveShape(drag.shape, dx, dy)
            );
        },
        onMouseUp(e, canvas, ctx, rc) {
            useDragStore.getState().stopDrag();
            useHistoryStore.getState().pushSnapshot();
       },
    }
}

export function findTextAt(worldX: number, worldY: number) {
    const shapes = useShapeStore.getState().shapes;

    for (let i = shapes.length - 1; i >= 0; i--) {
        const shape = shapes[i];
        if(!shape) return
        if (shape.type !== "text") continue;
        if (
            worldX >= shape.x &&
            worldX <= shape.x + shape.width &&
            worldY >= shape.y &&
            worldY <= shape.y + shape.height
        ) {
            return shape;
        }
    }

    return undefined;
}

export function handleDoubleClick(e: MouseEvent) {
    
    console.log({
        target: e.target,
        currentTarget: e.currentTarget,
        detail: e.detail,
        timeStamp: e.timeStamp,
        isEditing: useTextEditorStore.getState().isEditing,
    });
    
    const editor = useTextEditorStore.getState();
    if (editor.isEditing) {
        console.log("ignore");
        
        return;
    }
    e.preventDefault();

    const canvas = getCanvas();
    const rect = canvas.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const { worldX, worldY } = screenToWorld(mouseX, mouseY);

    const shape = findTextAt(worldX, worldY);

    if (!shape) return;

    editor.edit(       
        shape.id,
        shape.x,
        shape.y,
        shape.text,
        shape.color
    )
}

export function getElementAtPosition(screenX:number, screenY:number):Shape|undefined{
    const {worldX, worldY} = screenToWorld(screenX, screenY)
    const shapes = useShapeStore.getState().shapes

    for(let i = shapes.length - 1; i >=0 ; i--){
        const shape = shapes[i]
        if(!shape) return
        if(isHit(shape, worldX, worldY)){
            return shape
        }
    }
    return undefined
}

function isHit(shape:Shape, x: number, y: number){
    switch (shape.type) {
        case "rect":
        case "text": {
            const scale = useTransformationToolStore.getState().scale
            const tolerance = 5 / scale
            let minX = shape.x
            let maxX = shape.x + shape.width
            let minY = shape.y
            let maxY = shape.y + shape.height
            return (x >= minX - tolerance && x <= maxX  + tolerance && y >= minY - tolerance && y <= maxY + tolerance) 
        }
        case "diamond": {
            const scale = useTransformationToolStore.getState().scale
            const tolerance = 5 / scale
            let minX = Math.min(shape.top[0], shape.right[0], shape.bottom[0], shape.left[0])
            let maxX = Math.max(shape.top[0], shape.right[0], shape.bottom[0], shape.left[0])
            let minY = Math.min(shape.top[1], shape.right[1], shape.bottom[1], shape.left[1])
            let maxY = Math.max(shape.top[1], shape.right[1], shape.bottom[1], shape.left[1])
            return (x >= minX - tolerance && x <= maxX  + tolerance && y >= minY - tolerance && y <= maxY + tolerance)
        }    
        case "ellipse" : {
            const scale = useTransformationToolStore.getState().scale
            const tolerance = 4 / scale;
            const rx = shape.width / 2 + tolerance;
            const ry = shape.height / 2 + tolerance;
            const dx = x - shape.centerX;
            const dy = y - shape.centerY;

            return (
                (dx * dx) / (rx * rx) +
                (dy * dy) / (ry * ry)
            ) <= 1;
        }
        case "line":
        case "arrow": {
            const scale = useTransformationToolStore.getState().scale
            const tolerance = 5 / scale
            return ( distanceToSegment( [x, y], shape.startPoint, shape.endPoint ) <=    tolerance
            );
        }
        case "freeHand": {
            const scale = useTransformationToolStore.getState().scale;
            const tolerance = 5 / scale;
            for (let i = 0; i < shape.points.length - 1; i++) {
                if (distanceToSegment([x,y], shape.points[i]!, shape.points[i + 1]!) <= tolerance) return true
            }
            return false;
        }
        default:
            break;
    }
}

function distanceToSegment(worldPoints:Point, start: Point, end: Point){
    const [px, py] = worldPoints;
    const [x1, y1] = start;
    const [x2, y2] = end;

    const dx = x2 - x1;
    const dy = y2 - y1;

    if (dx === 0 && dy === 0) {
        return Math.hypot(px - x1, py - y1);
    }

    let t = ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy);

    t = Math.max(0, Math.min(1, t));

    const closestX = x1 + t * dx;
    const closestY = y1 + t * dy;

    return Math.hypot(px - closestX, py - closestY);
}

function moveShape(shape:Shape, dx:number, dy:number):Shape{
    switch (shape.type) {
        case "rect":
        case "text":
            return {
                ...shape,
                x: shape.x + dx,
                y: shape.y + dy
            }
        case "ellipse": 
        return {
            ...shape,
            centerX: shape.centerX + dx,
            centerY: shape.centerY + dy
        }
        case "diamond":
            return {
                ...shape,
                top: [shape.top[0] + dx, shape.top[1] + dy],
                right: [shape.right[0] + dx, shape.right[1] + dy],
                bottom: [shape.bottom[0] + dx, shape.bottom[1] + dy],
                left: [shape.left[0] + dx, shape.left[1] + dy],
            };

        case "line":
            return {
                ...shape,
                startPoint: [
                    shape.startPoint[0] + dx,
                    shape.startPoint[1] + dy,
                ],
                endPoint: [
                    shape.endPoint[0] + dx,
                    shape.endPoint[1] + dy,
                ],
            };

        case "arrow":
            return {
                ...shape,
                startPoint: [
                    shape.startPoint[0] + dx,
                    shape.startPoint[1] + dy,
                ],
                endPoint: [
                    shape.endPoint[0] + dx,
                    shape.endPoint[1] + dy,
                ],
            };
        case "freeHand":
            return {
                ...shape,
                startPoint: [
                    shape.startPoint[0] + dx,
                    shape.startPoint[1] + dy,
                ],
                points: shape.points.map(([x, y]) => [
                    x + dx,
                    y + dy,
                ]),
            };
        default:
            return shape;
    }
}   