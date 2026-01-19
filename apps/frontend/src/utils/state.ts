import { create } from 'zustand'
import { Point, Shape, Tool } from './helpers'

type toolState = {
    currentTool : Tool
    setTool : (tool: Tool) => void
}

type shapeState = {
    shapes : Shape[] | [],
    addShape : (shape: Shape) => void
}

type TextState = {
    startPoints:Point 
    isTyping : boolean,
    setIsTyping: (boolValue : boolean) => void
}

export const useCurrentToolStore = create<toolState>((set) => ({
    currentTool: "selection",
    setTool: (tool) => {console.log('Updating tool to:', tool); 
        set({currentTool : tool})}
}))

export const useShapeStore = create<shapeState>((set) => ({
    shapes: [],
    addShape : (Shape) => set((state) => ({shapes : [...state.shapes, Shape]}))
}))

export const useRenderStore = create((set) => ({
    render: false,
    setRender : () => set(() => {})
}))

export const useTextToolStore = create<TextState>((set) => ({
    startPoints: [0,0],
    isTyping: false,
    setIsTyping: (boolValue) => set(() => ({isTyping : boolValue}))
}))