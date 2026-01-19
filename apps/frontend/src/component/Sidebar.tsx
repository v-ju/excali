import GenericButton from "./GenericButton"
import { Menu} from "lucide-react"

function Sidebar() {
  return (
    <div className="flex absolute top-4 border border-gray-200 rounded-md shadow-2xl left-4">
      
        <GenericButton icon={<Menu color="#000000" size={18} strokeWidth={1}/>} />
      
    </div>
  )
}

export default Sidebar
