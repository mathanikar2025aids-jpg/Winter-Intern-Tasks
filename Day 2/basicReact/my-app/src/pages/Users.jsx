import { useState } from "react"
import { Plus, Search } from "lucide-react"
import UserTable from "@/components/UserTable"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const initialUsers = [
  { id: 1, name: "Anitha Raman", email: "anitha@example.com", role: "Admin", status: "Active", joined: "12 Jan 2026" },
  { id: 2, name: "Karthik Venkat", email: "karthik@example.com", role: "Editor", status: "Active", joined: "03 Mar 2026" },
  { id: 3, name: "Divya Mohan", email: "divya@example.com", role: "Viewer", status: "Pending", joined: "21 Jun 2026" },
  { id: 4, name: "Suresh Pillai", email: "suresh@example.com", role: "Editor", status: "Suspended", joined: "09 Aug 2026" },
  { id: 5, name: "Meena Iyer", email: "meena@example.com", role: "Viewer", status: "Active", joined: "30 Oct 2026" },
]

export default function Users() {
  const [users, setUsers] = useState(initialUsers)
  const [query, setQuery] = useState("")

  const filtered = users.filter((u) =>
    `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase())
  )

  const addUser = () => {
    const id = Date.now()
    setUsers((prev) => [
      { id, name: `New User ${prev.length + 1}`, email: `user${prev.length + 1}@example.com`, role: "Viewer", status: "Pending", joined: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) },
      ...prev,
    ])
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or email"
            className="pl-8"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button className="ml-auto" onClick={addUser}>
          <Plus /> Add user
        </Button>
      </div>
      <Card>
        <UserTable users={filtered} onDelete={(id) => setUsers((p) => p.filter((u) => u.id !== id))} />
      </Card>
    </div>
  )
}
