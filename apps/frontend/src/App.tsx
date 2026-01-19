
import { useRef , useEffect, useLayoutEffect, useState} from "react"
import Topbar from "./component/Topbar"
import Sidebar from "./component/Sidebar"
import UndoRedo from "./component/UndoRedo"
import { initDraw } from "."
import { useShapeStore, useTextToolStore } from "./utils/state"
import { reqRender, Shape} from "./utils/helpers"
import { nanoid } from "nanoid"
import rough from 'roughjs';

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)
  const rcRef = useRef<ReturnType<typeof rough.canvas> | null>(null)
  const textRef = useRef<HTMLTextAreaElement>(null)

  const focusText = () => {
    textRef.current?.focus()
  }
  const shapes = useShapeStore((state) => (state.shapes))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctxRef.current = ctx
    rcRef.current = rough.canvas(canvas)
    
    reqRender(canvas, ctx, rcRef.current)
    initDraw(canvas, focusText)

  },[])

  useEffect(()=>{
     const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctxRef.current = ctx
    rcRef.current = rough.canvas(canvas)
    
    reqRender(canvas, ctx, rcRef.current)
  },[shapes])

  const setIsTyping = useTextToolStore((state) => (state.setIsTyping))
  const isTyping = useTextToolStore((state) => (state.isTyping))
  const startPoints = useTextToolStore((state) => (state.startPoints))
  
  const addShape = useShapeStore.getState().addShape

  function cancelText(){
    const textarea = textRef.current
    if(!textarea ) return
    textarea.value = "";
    setIsTyping(false);
    useTextToolStore.setState({startPoints: [0,0]})
  }

  function commitText(){
    const canvas = canvasRef.current
    const textarea = textRef.current
    const ctx = ctxRef.current
    
    if (!canvas || !textarea || !ctx ) return
    
    const raw = textarea.value

    const trimmedData = raw.trim()

    if(!trimmedData){
      cancelText()
      return;
    }

    const startPoints = useTextToolStore.getState().startPoints;
    const x = startPoints[0], y = startPoints[1]

    const splitLines = raw.split("\n");
    const noOfLines = splitLines.length;

    const measuredText:number[] = []

    ctx!.font = "16px Arial, sans-serif"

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

    
    const draftShape:Shape = {
      id: nanoid(6),
      type:"text",
      x,
      y,
      text: raw,
      width: maxWidth,
      height,
      fontSize: 16, //remove static
      fontFamily: "Arial, sans-serif",
      lineHeight 
    }

    addShape(draftShape)
    textarea.value = ""
    setIsTyping(false)
    useTextToolStore.setState({startPoints: [0,0]})
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>){
      if(e.key === "Escape"){
        e.preventDefault();
        cancelText()
        return;
      }
      if(e.key === "Enter" && !e.shiftKey){
        e.preventDefault()
        commitText()
        return;
      }
  }

  function handleOnPointerDownCapture(e: React.PointerEvent<HTMLDivElement>){
    const isTyping = useTextToolStore.getState().isTyping
    if(isTyping){
      commitText()
    }
  }

  return (
    <div className="relative" onPointerDownCapture={handleOnPointerDownCapture}>
      <canvas ref={canvasRef} 
       className="" width={window.innerWidth} height={window.innerHeight}/>  
      <Topbar/>
      <Sidebar/>
      <UndoRedo/>
      <textarea ref={textRef} onKeyDown={handleKeyDown} className="outline-0" 
      style={{ position: 'absolute', left:startPoints[0], top:startPoints[1], background: "transparent", border:"none", resize: "none",
      visibility: isTyping ? "visible" : "hidden", opacity: isTyping ? 1 : 0, fieldSizing: "content" , overflow: "hidden"}}/> 
    </div>
  )
}

export default App
