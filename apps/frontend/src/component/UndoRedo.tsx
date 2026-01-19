import { Undo2, Redo2 } from "lucide-react"
import GenericButton from "./GenericButton"

function UndoRedo() {
  return (
    <div className="absolute bottom-10 left-4 ">
      <div className="flex border border-gray-200 rounded-md shadow-2xl ">
        <GenericButton icon={<Undo2 color="#000000" size={18} strokeWidth={1} className=""/>}/>
      <div className="px-2 hover:bg-purple-100 flex border-0 rounded-md">
        <button className="text-gray-500">100%</button>
      </div>
      <GenericButton icon={<Redo2 color="#000000" size={18} strokeWidth={1} className=""/>}/>
      </div>
    </div>
  )
}

export default UndoRedo
