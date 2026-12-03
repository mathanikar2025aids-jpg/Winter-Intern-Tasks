import { useState } from "react"
import Sidebar from "@/components/Sidebar"
import Navbar from "@/components/Navbar"
import Dashboard from "@/pages/Dashboard"
import Users from "@/pages/Users"
import Settings from "@/pages/Settings"

const pages = {
  dashboard: { title: "Dashboard", Component: Dashboard },
  users: { title: "Users", Component: Users },
  settings: { title: "Settings", Component: Settings },
}

export default function App() {
  const [page, setPage] = useState("dashboard")
  const [menuOpen, setMenuOpen] = useState(false)
  const { title, Component } = pages[page]

  return (
    <div className="min-h-screen">
      <Sidebar page={page} onNavigate={setPage} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="lg:pl-60">
        <Navbar title={title} onMenu={() => setMenuOpen(true)} />
        <main className="p-4 lg:p-6">
          <Component />
        </main>
      </div>
    </div>
  )
}
