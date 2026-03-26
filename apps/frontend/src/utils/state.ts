import { create } from 'zustand'
import { CanvasColor, Fill, FillColor, Sloppiness, StrokeColor, StrokeStyle, StrokeWidth, ToolOptionState, type DraftShapeState, type PanZoomState, type shapeState, type TextState, type toolState, type TransformationProps } from './types';
import { subscribeWithSelector } from 'zustand/middleware';
import { lightTheme, strokeWidth, themes } from './theme';


export const useCurrentToolStore = create(subscribeWithSelector<toolState>((set) => ({
    currentTool: "selection",
    setTool: (tool) => {console.log('Updating tool to:', tool); 
        set({currentTool : tool})}
})))

export const useShapeStore = create(subscribeWithSelector<shapeState>((set) => ({
    shapes: [],
    addShape : (Shape) => set((state) => ({shapes : [...state.shapes, Shape]}))
})))

export const useDraftShapeStore = create(subscribeWithSelector<DraftShapeState>((set) => ({
    draftShape: null,
    setDraftShape: (shape) => set({draftShape: shape}),
    clearDraftShape: () => set({draftShape: null})
})))


export const useTextToolStore = create<TextState>((set) => ({
    startPoints: [0,0],
    isTyping: false,
    setIsTyping: (boolValue) => set(() => ({isTyping : boolValue}))
}))

export const useTransformationToolStore = create(subscribeWithSelector<TransformationProps>((set) => ({
    screenCenterX:window.innerWidth / 2,
    screenCenterY:window.innerHeight / 2,
    cameraX: 0,
    cameraY: 0,
    scale: 1,
    minScale: 0.1,
    maxScale: 30,
    transformCamera: (x:number, y:number) => set(() => ({cameraX: x, cameraY: y})),

    transformCameraandScale: (x: number, y: number, s: number) => 
        set(() => ({cameraX: x, cameraY: y, scale: s})),

    reset: () => {
        set({scale: 1, cameraX: 0, cameraY:0})
    },

})))

export const usePanZoomStore = create<PanZoomState>((set) => ({
    isPanning: false,
    setIsPanning: (bool: boolean) => set(() => ({isPanning : bool}))
}))

const DEFAULT_STROKE_COLOR: StrokeColor = "s1"
const DEFAULT_CANVAS_COLOR: CanvasColor = "c1"
const DEFAULT_CANVAS_FILL: Fill = "fill"
const DEFAULT_CANVAS_STROKE_WIDTH:StrokeWidth = "med"
const DEFAULT_CANVAS_STROKESTYLE:StrokeStyle = "solid"
const DEFAULT_CANVAS_SLOPPINESS: Sloppiness =  "med" 
const DEFAULT_CANVAS_FILL_COLOR: FillColor = "c1"


export const useToolOptionState = create(subscribeWithSelector<ToolOptionState>((set) => ({ 
    mode:"light",
    setMode: (m) => set(() => ({mode: m})),

    theme: lightTheme,
    setTheme: (t) => set({theme: t}),

    canvasColor: DEFAULT_CANVAS_COLOR,
    setCanvasColor: (c) => set({canvasColor:c}),

    strokeColor: DEFAULT_STROKE_COLOR,
    setStrokeColor: (c) => set({strokeColor: c}),

    fill: DEFAULT_CANVAS_FILL,
    setFill: (f) => set({fill: f}),

    strokeWidth: DEFAULT_CANVAS_STROKE_WIDTH,
    setStrokeWidth: (w) => set({strokeWidth: w}),

    strokeStyle: DEFAULT_CANVAS_STROKESTYLE,
    setStrokeStyle: (s) => set({strokeStyle: s}),

    sloppiness: DEFAULT_CANVAS_SLOPPINESS,
    setSloppiness: (s) => set({sloppiness: s}),

    fillColor: DEFAULT_CANVAS_FILL_COLOR,
    setFillColor: (f) => set({fillColor: f})
})))
