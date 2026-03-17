import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Menu, Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export default function Topbar({ setOpen, setDark, dark }) {
  // const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [dark])

  return (
    <div className="w-full flex justify-between items-center p-4 border-b bg-white dark:bg-black">
      
      <div className="flex items-center gap-3">
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu className="dark:text-white"/>
        </button>

        <input
          type="text"
          placeholder="Search..."
          className="border rounded-lg px-3 py-2 w-40 md:w-80 dark:bg-black dark:border-gray-700"
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Dark mode toggle */}
        <button onClick={() => setDark(!dark)}>
          {dark ? <Sun className="text-white"/> : <Moon className="text-gray-800" />}
        </button>

        <Avatar>
          <AvatarFallback>RC</AvatarFallback>
        </Avatar>
      </div>
    </div>
  )
}