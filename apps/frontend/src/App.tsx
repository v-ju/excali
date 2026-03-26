import rough from 'roughjs'
import { useRef , useEffect } from "react"
import { RoughCanvas } from "roughjs/bin/canvas"
import { useTextToolStore, useToolOptionState } from "./utils/state"
import { worldToScreen } from './utils/globalFunctions'
import Topbar from './component/Topbar'
import Sidebar from './component/Sidebar'
import { initCanvasEngine } from './utils/canvasEngine'
import { initDraw } from '.'
import ToolOptionsPalette from './component/ToolOptionsPalette'
import Zoom from './component/Zoom'
import UndoRedo from './component/UndoRedo'
import { cancelText, commitText, getTextState } from './utils/helpers/textTool'
import Theme from './component/Theme'
import { canvasPalette } from './utils/theme'

function App() {

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rcRef = useRef<RoughCanvas>(null)
  const textRef = useRef<HTMLTextAreaElement>(null)
  const mode = useToolOptionState((state) => (state.mode))
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    rcRef.current = rough.canvas(canvas)
    
    const rc = rcRef.current
    if(!rc) return

    const txt = textRef.current

    if(!txt) return

    initCanvasEngine(canvas, ctx, rc, txt)
    initDraw()

  },[])

  useEffect(() => {

    const root = document.documentElement
    if(mode === "dark"){
      root.classList.add("dark")
    }else{
      root.classList.remove("dark")
    }

  },[mode])
  
  const isTyping = useTextToolStore((state) => (state.isTyping))
  const startPoints = useTextToolStore((state) => (state.startPoints))
  const {screenX, screenY} = worldToScreen(startPoints[0], startPoints[1])
  
  let textMode:"commit" | "cancel" | null = null
  
  function handleBlur(e: React.FocusEvent<HTMLTextAreaElement>){
    if(textMode === "commit"){
      commitText()
    }else if(textMode === "cancel"){
      const {textarea,isEmpty} = getTextState()
      cancelText(isEmpty, textarea)
    }
    textMode = null
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>){
      if(e.key === "Escape"){
        e.preventDefault();
        textMode = "commit"
        textRef.current?.blur()
        return;
      }else if(e.key === "Enter" && !e.shiftKey){
        return;
      }
  }

  function handleMouseDownCapture(e: React.PointerEvent<HTMLDivElement>){
    if(isTyping){
      e.preventDefault()
      commitText()
    }
  }

  const canvasColorKey = useToolOptionState((state) => (state.canvasColor))
  const currentCanvasColor = canvasPalette[mode][canvasColorKey]

  console.log(canvasColorKey)
  return (
    <div className="relative"  onPointerDown={handleMouseDownCapture}>
      <canvas style={{backgroundColor: currentCanvasColor}}  ref={canvasRef} 
      width={window.innerWidth} height={window.innerHeight}/>  
      <Topbar/>
      <Sidebar/>
      <Zoom/>
      <UndoRedo/>
      <ToolOptionsPalette/>
      <Theme/>
      <textarea ref={textRef} onBlur={handleBlur} onKeyDown={handleKeyDown}  className="outline-0 " 
      style={{ position: 'absolute', left:screenX, top:screenY, background: "transparent", border:"none", resize: "none", fontFamily: "Virgil, Segoe UI, Helvetica, Arial, sans-serif",
      visibility: isTyping ? "visible" : "hidden", opacity: isTyping ? 1 : 0, fieldSizing: "content" , overflow: "hidden"}}/> 
    </div>
  )
}

export default App
