import { useCurrentToolStore } from "../utils/state"
import { Tool } from "../utils/helpers/types"

type ButtonProps = {
    icon: React.ReactNode,  
    tool: Tool ,
    title?: string,
    
}

export default function GenericButton({icon, tool, title}:ButtonProps) {
  
  const currentTool = useCurrentToolStore((state) => state.currentTool)
  const setTool = useCurrentToolStore((state) => state.setTool)
  
  return (
    <button className={`p-1 max-md:p-1 max-md:m-1 border-0 rounded-md group ${currentTool === tool ? "palette-btn-active" : "hover:bg-btn-light-hover dark:hover:bg-btn-dark-hover"}`} 
    onClick={() => setTool(tool)}>
        {icon}
    </button>
  )
}

