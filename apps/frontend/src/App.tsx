import rough from 'roughjs'
import { useRef , useEffect } from "react"
import { RoughCanvas } from "roughjs/bin/canvas"
import { useShapeStore, useToolOptionState } from "./utils/state"
import { clearCanvas, getPersistedCanvas } from './utils/globalFunctions'
import Topbar from './component/Topbar'
import { initCanvasEngine } from './utils/canvasEngine'
import { initDraw } from '.'
import ToolOptionsPalette from './component/ToolOptionsPalette'
import Zoom from './component/Zoom'
import UndoRedo from './component/UndoRedo'
import Theme from './component/Theme'
import { canvasPalette } from './utils/theme'
import { TextArea } from './component/TextArea'

function App() {

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rcRef = useRef<RoughCanvas>(null)
  const mode = useToolOptionState((state) => (state.mode))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    rcRef.current = rough.canvas(canvas)
    
    const rc = rcRef.current
    if(!rc) return
    
    initCanvasEngine(canvas, ctx, rc)
    initDraw()
    getPersistedCanvas()
  },[])

  useEffect(() => {
    const root = document.documentElement
    if(mode === "dark"){
      root.classList.add("dark")
    }else{
      root.classList.remove("dark")
    }
  },[mode])
  
  const resizeCanvas = () => {
    const canvas = canvasRef.current
    if(!canvas) return
    const rect = canvas?.parentElement?.getBoundingClientRect()
    if(!rect) return
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clearCanvas()
  }

  useEffect(() => {
    const parent = canvasRef.current?.parentElement
    if(!parent) return
    const observer = new ResizeObserver(() => {
      resizeCanvas()
      clearCanvas()
    })

    observer.observe(parent);
    return () => observer.disconnect()
  }, [])

  const canvasColorKey = useToolOptionState((state) => (state.canvasColor))
  const currentCanvasColor = canvasPalette[mode][canvasColorKey]

  return (
    <div className={`relative overflow-hidden h-dvh w-dvw`}  >
      <canvas style={{position:"absolute" ,backgroundColor: currentCanvasColor}}  ref={canvasRef}/>  
      <Topbar/>
      <Zoom/>
      <UndoRedo/>
      <ToolOptionsPalette/>
      <Theme/>
      <TextArea/>
    </div>
  )
}

export default App

