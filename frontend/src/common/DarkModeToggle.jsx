import { HiSun } from "react-icons/hi";
import { IoMdMoon } from "react-icons/io";
import { useDarkMode } from "@/providers/DarkModeContext";

function DarkModeToggle() {

  const {toggleDarkMode,isDarkMode} = useDarkMode()
  return (
    <button onClick={toggleDarkMode} className="ml-5">
      {isDarkMode ? (
        <HiSun className="w-5 h-5 text-yellow-400" />
      ):(
         <IoMdMoon className="w-5 h-5 text-secondary-500" />
      )}
    </button>
  );
}
export default DarkModeToggle;
