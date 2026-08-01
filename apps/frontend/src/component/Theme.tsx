import { MoonIcon, Sun } from "lucide-react";
import { useToolOptionState } from "../utils/state";

export default function Theme() {
    const mode = useToolOptionState((state) => (state.mode))
    const setMode = useToolOptionState((state) => (state.setMode))

    const iconBaseClass = "border-none rounded-full transition duration-300 ease-in-out"

  return (
    <div  className="absolute right-5 top-5" >
        <div className="relative  border border-gray-300 dark:border-gray-100 rounded-2xl *:m-1">
            <button className="flex rounded-full border-none md:*:m-1 max-md:mx-2">                 
                <Sun size={15} className={`${iconBaseClass} ${mode === "light" ? "opacity-0" : "opacity-100"} text-sun`} onClick={() => setMode("light")}/>           
                <MoonIcon size={15} className={`${iconBaseClass} ${mode === "dark" ? "opacity-0" : "opacity-100"}  text-moon`} onClick={() => setMode("dark")}/>
            </button>
        </div>
    </div>
  )
}
