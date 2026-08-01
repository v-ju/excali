import { Redo2, Undo2 } from 'lucide-react'

export default function UndoRedo() {

  const iconBaseClass = "palette-btn-inactive dark:text-white text-black border-none flex justify-center items-center h-9 w-12 max-md:h-6 max-md:w-9"
  
  return (
     <div className="absolute bottom-5 max-md:bottom-3 left-45 ">
      <div className="flex shadow-2xl  ">
          <button className={`${iconBaseClass} rounded-l-sm`}>
            <Undo2 strokeWidth={1} className="p-1"/>
          </button>
          
          <button className={`${iconBaseClass} rounded-r-sm`}>
            <Redo2 strokeWidth={1} className="p-1"/>
          </button>
      </div>
    </div>
  )
} 
