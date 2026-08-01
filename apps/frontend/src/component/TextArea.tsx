import { useEffect, useRef } from "react";
import { useHistoryStore, useShapeStore, useTextEditorStore, useToolOptionState, useTransformationToolStore } from "../utils/state";
import { worldToScreen } from "../utils/globalFunctions";
import { Shape } from "../utils/types";
import { getContext } from "../utils/canvasEngine";
import { nanoid } from "nanoid";
import { strokePalette } from "../utils/theme";

export function TextArea() {
  const ref = useRef<HTMLTextAreaElement>(null);

  const { isEditing, x, y, value, setValue } = useTextEditorStore();

  const {screenX,screenY}=worldToScreen(x,y);
   
  const currentColor = useTextEditorStore.getState().color
  useEffect(() => { 
    if(isEditing){
    requestAnimationFrame(() => {
      const textarea = ref.current;
      if (!textarea) return;

      textarea.focus();

      const end = textarea.value.length;
      textarea.setSelectionRange(end, end);
    });

  }},[isEditing]);

  const handleOnKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if(e.key === "Escape"){ 
      commitText(e.currentTarget.value);
    }
  }

  return (
    <textarea ref={ref} value={value} onChange={(e) => setValue(e.target.value)} onBlur={(e) => commitText(e.currentTarget.value)} onKeyDown={handleOnKeyDown} style={{ zIndex:100, position:"absolute", left:screenX, top:screenY - 5, background:"transparent", border:"none", outline:"none", resize:"none", overflow:"hidden", visibility : isEditing ? "visible" : "hidden", pointerEvents: "auto", fontFamily: "Virgil, Segoe UI, Helvetica, Arial, sans-serif", color:currentColor}} />
  );
}

export function commitText(text?: string) {
  const {strokeColor} = useToolOptionState.getState()
  const mode = useToolOptionState.getState().mode

  const currentColor = strokePalette[mode][strokeColor]
  const editor = useTextEditorStore.getState();

  if(!editor.isEditing) return;

  const ctx = getContext();

  if(!ctx) return;

  const finalText = text ?? editor.value

  ctx.font = "16px Virgil";

  const lines = finalText.split("\n");

  const width = Math.max(...lines.map( l => ctx.measureText(l).width));

  const height = lines.length*16*1.2;

  if (editor.editingId) {
    if (finalText === "") {
      useShapeStore.getState().removeShape(editor.editingId);
    } else {
      useShapeStore.getState().updateShape(editor.editingId, (shape) => {
        if (shape.type !== "text") return shape;
          return {...shape, text: finalText, width, height}
      })
    }} else {
      if (finalText !== "") {
        useShapeStore.getState().addShape({
          id: nanoid(),
          type: "text",
          x: editor.x,
          y: editor.y,
          text: finalText,
          color: currentColor,
          width,
          height,
          fontSize: 16,
          fontFamily: "Virgil",
          lineHeight: 16 * 1.2
        })
      } 
    }
    useHistoryStore.getState().pushSnapshot();
    editor.stop();
}

export function drawText(shape: Shape, ctx: CanvasRenderingContext2D){   
    if(shape.type!=="text") return;
    const editor = useTextEditorStore.getState();

    if ( editor.isEditing && editor.editingId === shape.id ) return

    const scale = useTransformationToolStore.getState().scale;

    const {screenX,screenY} = worldToScreen(shape.x,shape.y);

    ctx.save();

    ctx.font = `${shape.fontSize * scale}px Virgil, Segoe UI, Helvetica, Arial, sans-serif`

    ctx.fillStyle= shape.color;

    ctx.textBaseline="top";

    shape.text.split("\n").forEach((line,i) => {
      ctx.fillText(line, screenX, screenY + i*shape.lineHeight*scale);
    });

    ctx.restore();
}