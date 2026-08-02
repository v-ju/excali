import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware';
import { lightTheme } from './theme';
import { CanvasColor, CanvasSnapshot, DragState, Fill, FillColor, HistoryState, Sloppiness, StrokeColor, StrokeStyle, StrokeWidth, ToolOptionState, type DraftShapeState, type shapeState, type TextState, type toolState, type TransformationProps  } from './types';
import { persistCanvas } from './globalFunctions';


export const useCurrentToolStore = create(subscribeWithSelector<toolState>((set) => ({
    currentTool: "selection",
    setTool: (tool) => set({currentTool : tool})
})))

export const useShapeStore = create(subscribeWithSelector<shapeState>((set, get) => ({
  shapes: [],
  addShape : (Shape) => set((state) => ({shapes : [...state.shapes, Shape]})),
  updateShape: (id, updater) =>
    set((state) => ({
      shapes: state.shapes.map((shape) =>
        shape.id === id ? updater(shape) : shape
      ),
      
    })),
  findShape: (id) => {
    return get().shapes.find((shape) => shape.id === id);
  },
  removeShape: (id) =>
    set((state) => ({
      shapes: state.shapes.filter(
          (shape) => shape.id !== id
      ),
  })),
})))

export const useDraftShapeStore = create(subscribeWithSelector<DraftShapeState>((set) => ({
  draftShape: null,
  setDraftShape: (shape) => set({draftShape: shape}),
  clearDraftShape: () => set({draftShape: null})
})))

export const useDragStore = create<DragState>((set) => ({
  active : null,

  startDrag: (shapeId, startMouse, shape) => set({
    active: { shapeId, startMouse, shape}
  }),

  stopDrag: () => set({
    active : null
  })
}))

export const useTextEditorStore = create(subscribeWithSelector<TextState>((set) => ({
  isEditing: false,
  editingId: null,
  x: 0,
  y: 0,
  value: "",
  color: "",
  createText: (x, y, color) =>
    set({
      isEditing: true,
      editingId: null,
      x,
      y,
      value: "",
      color: color
    }),
  edit: (id, x, y, text, color) =>
    set({
      isEditing: true,
      editingId: id,
      x,
      y,
      value: text,
      color: color
    }),

  setValue: (value) => set({ value }),

  stop: () =>
    set({
      isEditing: false,
      editingId: null,
      value: "",
    }),
})));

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

const DEFAULT_STROKE_COLOR: StrokeColor = "s1"
const DEFAULT_CANVAS_COLOR: CanvasColor = "c1"
const DEFAULT_CANVAS_FILL: Fill = "solid"
const DEFAULT_CANVAS_STROKE_WIDTH:StrokeWidth = "med"
const DEFAULT_CANVAS_STROKESTYLE:StrokeStyle = "solid"
const DEFAULT_CANVAS_SLOPPINESS: Sloppiness =  "med" 
const DEFAULT_CANVAS_FILL_COLOR: FillColor = "c1"


export const useToolOptionState = create(subscribeWithSelector<ToolOptionState>((set) => ({ 
    mode:"dark",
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

export const useHistoryStore = create<HistoryState>((set, get) => ({
  history: [
    {
      shapes: [],
      scale: 1,
      cameraX: 0,
      cameraY: 0
    }
  ],
  currentIndex: 0,
  pushSnapshot: () => {
    const {shapes} = useShapeStore.getState();

    const { scale , cameraX, cameraY} = useTransformationToolStore.getState();

    const snapshot: CanvasSnapshot = { 
      shapes: structuredClone(shapes), 
      scale,
      cameraX,
      cameraY
    }

    const { history, currentIndex } = get();
    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push(snapshot);

    set({ history: newHistory, currentIndex: newHistory.length - 1});
    persistCanvas(shapes, scale, cameraX, cameraY)
  },
  
  undo: () => {
    
    const { currentIndex, history } = get();

    if (currentIndex === 0) return;

    const previousSnapshot = history[currentIndex - 1];
    if (!previousSnapshot) return;

    useShapeStore.setState({
        shapes: structuredClone(previousSnapshot.shapes),
    });

    useTransformationToolStore.setState({
        scale: previousSnapshot.scale,
        cameraX: previousSnapshot.cameraX,
        cameraY: previousSnapshot.cameraY,
    });

    set({
        currentIndex: currentIndex - 1,
    });
  },

  redo: () => {
    const { currentIndex, history } = get();

    if (currentIndex >= history.length - 1) return;

    const nextSnapshot = history[currentIndex + 1];
    if (!nextSnapshot) return;

    useShapeStore.setState({
        shapes: structuredClone(nextSnapshot.shapes),
    });

    useTransformationToolStore.setState({
        scale: nextSnapshot.scale,
        cameraX: nextSnapshot.cameraX,
        cameraY: nextSnapshot.cameraY,
    });

    set({
        currentIndex: currentIndex + 1,
    });
  }

}))