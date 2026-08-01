import { Menu} from "lucide-react"


export default function Sidebar() {
  return (
    <div className="flex absolute top-4 border border-gray-200 dark:border-none rounded-md shadow-2xl left-4">
      <button className= "cursor-pointer flex justify-center items-center p-2 max-md:p-1 border-0 rounded-md palette-btn-inactive size-8 max-md:size-6 stroke-1">
        <Menu className="dark:text-white text-black"/>  
      </button>
    </div>
  )
}


