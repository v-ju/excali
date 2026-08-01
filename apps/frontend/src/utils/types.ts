import { RoughCanvas } from "roughjs/bin/canvas"
import { canvasPalette, darkTheme, fill, fillColorPalette, lightTheme, sloppiness, strokePalette, strokeStyle, strokeWidth, themes } from "./theme"

export type Coordinate = {wx : number, wy : number} | {sx:number,sy:number} 

export type TransformationProps = {
    screenCenterX:number,
    screenCenterY:number,
    cameraX:number,
    cameraY:number,
    scale:number,
    minScale: number,
    maxScale:number,
    transformCamera : (x:number, y:number) => void,
    transformCameraandScale: (x:number, y:number, s:number) => void
    reset: () => void,
}

export type ToolEventHandlers = {
    onMouseDown: (e:MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas) => void
    onMouseMove: (e:MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas) => void
    onMouseUp: (e:MouseEvent, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, rc: RoughCanvas) => void
}

export type Tool = "selection" | "rect" | "ellipse" | "diamond" | "line" | "arrow" | "freeHand" | "text" | "eraser"

export type Mode = keyof typeof themes

export type LightTheme = typeof lightTheme

export type DarkTheme = typeof darkTheme

export type ThemeMap = typeof themes

export type ThemeKey = keyof ThemeMap

export type StrokeColor = keyof (typeof strokePalette)[keyof typeof strokePalette]

export type CanvasColor = keyof (typeof canvasPalette)[keyof typeof canvasPalette]

export type FillColor = keyof (typeof fillColorPalette)[keyof typeof fillColorPalette]

export type StrokeWidth = keyof typeof strokeWidth

export type Fill = keyof typeof fill

export type StrokeStyle = keyof typeof strokeStyle

export type Sloppiness = keyof typeof sloppiness

export type Options = {
    seed: number,
    roughness: number,
    strokeWidth: number,
    stroke: string,
    strokeLineDash: number[],
    fill?: string,
    fillStyle?: string
}

export type Shape = {
    id: string,
    type: "rect",
    x: number,
    y: number,
    width: number,
    height: number,
    seed: number,
    roughness: number,
    strokeWidth: number,
    strokeColor: string,
    strokeStyle: string,
    fillColor: string,
    filltype: string
} | {
    id: string,
    type: "ellipse",
    worldStartX: number,
    worldStartY: number,
    centerX: number,
    centerY: number,
    width: number,
    height: number,
    seed: number,
    roughness: number,
    strokeWidth: number,
    strokeColor: string,
    strokeStyle: string,
    fillColor: string,
    filltype: string
} | {
    id: string,
    type: "diamond",
    top: Point,
    right: Point,
    bottom: Point,
    left: Point,
    seed: number,
    roughness: number,
    strokeWidth: number,
    strokeColor: string,
    strokeStyle: string,
    fillColor: string,
    filltype: string     
} | {
    id: string,
    type: "line",
    startPoint: Point,
    endPoint: Point,   
    seed: number,
    roughness: number,
    strokeWidth: number,
    strokeColor: string,
    strokeStyle: string,   
} | {
    id: string,
    type: "arrow",
    startPoint: Point,
    endPoint: Point,  
    headLength: number,
    angle:number,
    spread: number,
    seed: number,
    roughness: number,
    strokeWidth: number,
    strokeColor: string,
    strokeStyle: string,
} | {
    id: string,
    type: "freeHand",
    startPoint: Point,
    points: freeHandPoints,
    svgPath? : string,                                    
    seed: number,
    fill: string,
    fillStyle: string,
    stroke: string,
    roughness: number,
    strokeWidth: number  
} | {
    id: string,
    type: "text",
    x:number,
    y:number,
    color: string,
    text: string,
    width: number,
    height: number,
    fontSize: number,
    fontFamily: string,
    lineHeight: number,
}

export type DraftShape = Omit<Extract<Shape, {type: "rect"}>,'id'> 
    | Omit<Extract<Shape, {type: "ellipse"}>,'id'> 
    | Omit<Extract<Shape, {type: "diamond"}>,'id'> 
    | Omit<Extract<Shape, {type: "line"}>,'id'> 
    | Omit<Extract<Shape, {type: "arrow"}>,'id'> 
    | Omit<Extract<Shape, {type: "freeHand"}>,'id'> 
    | Omit<Extract<Shape, {type: "text"}>,'id'> 

export type Point = [number, number]

export type LinePoint = [number, number, number, number]

export type freeHandPoints = [number, number][]

export type toolState = {
    currentTool : Tool
    setTool : (tool: Tool) => void
}

export type shapeState = {
    shapes : Shape[] | [],
    addShape : (shape: Shape) => void
    updateShape(id:string, updater: (shape:Shape) => Shape): void,
    findShape: (id: string) => Shape | undefined;
    removeShape: (id: string) => void;
}

export type TextState = {
    isEditing: boolean;
    editingId: string | null;
    x: number;
    y: number;
    value: string;
    color: string
    createText: (x:number, y: number, color:string) => void,
    edit: (id: string, x: number, y: number, text: string, color:string) => void,
    setValue: (text: string) => void,
    stop: () => void
}

export type DragState = {
    active: {
        shapeId: string;
        startMouse: Point;
        shape:Shape
    } | null;

    startDrag(shapeId: string, startMouse:Point, shape:Shape): void;
    stopDrag(): void;
}
export type PanZoomState = {
    isPanning : boolean,
    setIsPanning: (bool : boolean) => void
}

export type DraftShapeState = {
    draftShape: DraftShape | null,
    setDraftShape: (shape:DraftShape) => void,
    clearDraftShape: () => void
}

export type ToolOptionState = {
    mode:Mode
    setMode: (mode: Mode) => void
    theme: ThemeMap[ThemeKey],
    setTheme:(t:ThemeMap[ThemeKey]) => void
    canvasColor: CanvasColor
    setCanvasColor: (c: CanvasColor) => void
    strokeColor: StrokeColor
    setStrokeColor: (c: StrokeColor) => void
    fill: Fill
    setFill: (f: Fill) => void,
    strokeWidth: StrokeWidth
    setStrokeWidth: (s: StrokeWidth) => void,
    strokeStyle: StrokeStyle
    setStrokeStyle: (s: StrokeStyle) => void  
    sloppiness: Sloppiness
    setSloppiness: (s: Sloppiness) => void  
    fillColor: FillColor
    setFillColor: (f:FillColor) => void
}

export type CanvasSnapshot = {
    shapes: Shape[];
    scale: number;
    cameraX: number;
    cameraY: number;
};

export type HistoryState = {
    history: CanvasSnapshot[]
    currentIndex: number
    pushSnapshot: () => void
    undo: () => void
    redo: () => void
    // clear: () => void
}