import { nanoid } from "nanoid";
import { screenToWorld, worldToScreen } from "../globalFunctions";
import { useShapeStore, useTextToolStore, useTransformationToolStore } from "../state";
import { Shape, ToolEventHandlers } from "../types";
import { getCanvas, getContext, getText } from "../canvasEngine";

export function TextTool():ToolEventHandlers{
    const setIsTyping = useTextToolStore.getState().setIsTyping

    return {
        onMouseDown(e, canvas, ctx, rc) {
            const isTyping = useTextToolStore.getState().isTyping
            if(isTyping) return
            setIsTyping(true)
            const {worldX, worldY} = screenToWorld(e.clientX, e.clientY)
           
            useTextToolStore.setState({startPoints : [worldX, worldY]})            
        },
        onMouseMove(e, canvas, ctx, rc) {
            const textarea = getText()
            textarea.focus()
        },
       
        onMouseUp(e, canvas, ctx, rc) {
            const textarea = getText()
            textarea.focus()    
        },
    }
}

export function getTextState(){
    
    const textarea = getText()
    const raw = textarea.value
    const trimmedText = raw.trim()
    
    return {textarea, raw, trimmedText, isEmpty: trimmedText.length === 0}
}

export function cancelText(isEmpty:boolean, textarea:HTMLTextAreaElement){
    const {setIsTyping} = useTextToolStore.getState()

    if(isEmpty){
        textarea.blur()
        textarea.value = "";
        setIsTyping(false);
        useTextToolStore.setState({startPoints: [0,0]})
    }
    return

}

export function commitText(){

    const {addShape} = useShapeStore.getState()
    const {setIsTyping} = useTextToolStore.getState()

    const canvas = getCanvas()
    const ctx = getContext()
    
    if (!canvas || !ctx ) return
    
    const {textarea, raw, isEmpty} = getTextState()

    cancelText(isEmpty, textarea)
    
    const startPoints = useTextToolStore.getState().startPoints;
    const x = startPoints[0], y = startPoints[1]

    const splitLines = raw.split("\n");
    const noOfLines = splitLines.length;

    const measuredText:number[] = []

    ctx.font = "16px Virgil, Segoe UI, Helvetica, Arial, sans-serif"

    splitLines.forEach(line => {
      const length = ctx.measureText(line)
      measuredText.push(length!.width)
    })

    
    let maxWidth:number = 0;
    measuredText.forEach(textLength => {
      if(textLength > maxWidth){
        maxWidth = textLength
      }
    })
    
    const lineHeight = 16 * 1.2
    const height = noOfLines * lineHeight
    
    
    const finalShape:Shape = {
      id: nanoid(6),
      type:"text",
      x,
      y,
      text: raw,
      width: maxWidth,
      height,
      fontSize: 16, //remove static
      fontFamily: "Virgil, sans-serif",
      lineHeight 
    }

    addShape(finalShape)
    textarea.value = ""
    setIsTyping(false)
    useTextToolStore.setState({startPoints: [0,0]})
}


export function drawText(shape:Shape, ctx:CanvasRenderingContext2D){
    if(!shape || shape.type !== "text") return;
    const scale = useTransformationToolStore.getState().scale
        
    const {screenX, screenY} = worldToScreen(shape.x, shape.y)
    ctx.font = `${shape.fontSize * scale}px Virgil, Segoe UI, Helvetica, Arial, sans-serif`
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    const lines = shape.text.split("\n")

    lines.forEach((line, i) => {
        const x = screenX
        const y = screenY + i * shape.lineHeight
        ctx.fillText(line, x, y)

    })

}