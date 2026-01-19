import { Tool } from "../utils/helpers"
import { useCurrentToolStore } from "../utils/state"

type ButtonProps = {
    icon: React.ReactNode,  
    tool: Tool ,
    title: string,
    
}

function GenericButton({icon, tool, title}:ButtonProps) {
  //const {currentTool, setTool} = useCurrentToolStore.getState()

  const currentTool = useCurrentToolStore((state) => state.currentTool)
  const setTool = useCurrentToolStore((state) => state.setTool)

  return (
    <button className={`p-2 border-0 rounded-md hover:bg-purple-100 group ${currentTool === tool ? "bg-purple-200" : ""}`} onClick={() => setTool(tool)}>
        {icon}
        
        {/* <div role="tooltip" className="absolute  hover:visible">{title}</div> */}
        
    </button>
  )
}

export default GenericButton
