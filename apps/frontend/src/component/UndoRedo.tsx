import { Redo2, Undo2 } from 'lucide-react'
import { useHistoryStore } from '../utils/state'

export default function UndoRedo() {
  const undo = useHistoryStore((state) => (state.undo))
  const redo = useHistoryStore((state) => (state.redo))
  const {history, currentIndex} = useHistoryStore.getState()
  
  const iconBaseClass = "palette-btn-inactive dark:text-white text-black border-none flex justify-center items-center h-9 w-12 max-md:h-6 max-md:w-9"
  
  return (
     <div className="absolute bottom-5 max-md:bottom-3 left-45 ">
      <div className="flex shadow-2xl  ">
          <button className={`${iconBaseClass} rounded-l-sm`} onClick={undo}>
            <Undo2 strokeWidth={1}  className={`p-1`} />
          </button>
          
          <button className={`${iconBaseClass} rounded-r-sm`} onClick={redo}>            
            <Redo2 strokeWidth={1} className="p-1"/>
          </button>
      </div>
    </div>
  )
} 
