import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sidebar from './components/dashboard/Sidebar'
import Topbar from './components/dashboard/Topbar'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Payments from './pages/Payments'
import Settings from './pages/Settings'
import { useState } from 'react'
import { Toaster } from "@/components/ui/sonner"
import Plans from './pages/Plans'

function App() {
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar open={open} setOpen={setOpen} />

        <div className={`${dark ? "dark" : ""} flex-1 bg-gray-100 dark:bg-black min-h-screen transition-colors`}>
          <Topbar setOpen={setOpen} setDark={setDark} dark={dark} />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/members" element={<Members />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/plans" element={<Plans />} />
          </Routes>
        </div>
      </div>
      <Toaster
        position="top-center"
        theme={dark ? "dark" : "light"}
        toastOptions={{
          style: {
            background: dark ? "#fff" : "#000",
            color: dark ? "#000" : "#fff",
            border: "1px solid #333",
            borderRadius: "12px",
            padding: "12px 16px",
            width: "fit-content",
            maxWidth: "90%",
            margin: "0 auto"
          }
        }}
      />
    </BrowserRouter>
  )
}

export default App
