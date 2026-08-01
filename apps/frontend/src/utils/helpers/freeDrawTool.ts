import { nanoid } from "nanoid";
import { clearCanvas, screenToWorld, worldToScreen } from "../globalFunctions";
import { useCurrentToolStore, useDraftShapeStore, useHistoryStore, useShapeStore, useToolOptionState, useTransformationToolStore } from "../state";
import { RoughCanvas } from "roughjs/bin/canvas";
import getStroke from "perfect-freehand";
import { DraftShape, freeHandPoints, Shape, ToolEventHandlers } from "../types";
import { strokeWidth as stroke, sloppiness as roughness, strokePalette} from "../theme";
import { getContext } from "../canvasEngine";

function getSvgPathFromStroke(stroke:number[][]) {
    if (!stroke.length) return "";

    const [firstX, firstY] = stroke[0]!;

    const d = stroke.reduce(
        (acc, [x, y], i, arr) => {
            const [nextX, nextY] = arr[(i + 1) % arr.length]!;
            
            acc.push(
                x!,
                y!,
                (x! + nextX!) / 2,
                (y! + nextY!) / 2
            );

            return acc;
        },
        ["M", firstX, firstY, "Q"] as (string | number)[]
    );

    d.push("Z");

    return d.join(" ");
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

            const last = pointsArray.at(-1);

            if (
                !last ||
                Math.hypot(
                    worldX - last[0],
                    worldY - last[1]
                ) > 1
            ) {
                pointsArray.push([worldX, worldY]);
            }

            const {strokeColor, strokeWidth, sloppiness} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode   

            draftShape = {
                type: "freeHand",
                startPoint:[worldStartX, worldStartY],
                points:pointsArray,
                seed,
                roughness: roughness[sloppiness],
                strokeWidth : stroke[strokeWidth],
                fill: strokePalette[mode][strokeColor],
                fillStyle:"solid", 
                stroke: "transparent"                
            }
            setDraftShape(draftShape)
        },

        onMouseUp(e, canvas, ctx, rc) {
            isDrawing = false

            const {strokeColor, strokeWidth, sloppiness} = useToolOptionState.getState()
            const mode = useToolOptionState.getState().mode   

            const finalShape:Shape = {
                id: nanoid(6),
                type: "freeHand",
                startPoint: [worldStartX, worldStartY],
                points: pointsArray,
                seed,
                roughness: roughness[sloppiness],
                strokeWidth : stroke[strokeWidth],
                fill: strokePalette[mode][strokeColor],
                fillStyle:"solid", 
                stroke: "transparent"
            }
            clearCanvas()
            addShape(finalShape)
            clearDraftShape()
            pointsArray = []
            useCurrentToolStore.getState().setTool("selection")
            useHistoryStore.getState().pushSnapshot();
        }
    }
}

export function drawFreeHand(shape: Shape | DraftShape, rc:RoughCanvas){
    if(!shape || shape.type !== "freeHand") return
    const scale = useTransformationToolStore.getState().scale
    const ctx = getContext()

    if ("svgPath" in shape && shape.svgPath) {
        rc.path(shape.svgPath, {
            fill: shape.fill,
            fillStyle: shape.fillStyle,
            stroke: shape.stroke,
            strokeWidth: shape.strokeWidth,
            roughness: shape.roughness,
            seed: shape.seed,
        });

        return;
    }

    const screenPoints = shape.points.map(([x, y]) => {
        const { screenX, screenY } = worldToScreen(x, y);

        return [screenX, screenY] as [number, number];
    });

    const stroke = getStroke(screenPoints, {
        size: shape.strokeWidth * 3 * scale,
        thinning: 0.5,
        streamline: 0.4,
        smoothing: 0.6,
        simulatePressure: true,
    });

    const path = getSvgPathFromStroke(stroke)

    ctx.fillStyle = shape.fill;

    const p = new Path2D(path);

    ctx.fill(p);
}