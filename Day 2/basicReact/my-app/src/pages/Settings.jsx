import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Settings() {
  const [form, setForm] = useState({ name: "My Store", email: "admin@example.com" })
  const [saved, setSaved] = useState(false)

  const update = (key) => (e) => {
    setSaved(false)
    setForm({ ...form, [key]: e.target.value })
  }

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle>General</CardTitle>
        <CardDescription>Basic details shown across your admin panel.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium">Store name</label>
          <Input id="name" value={form.name} onChange={update("name")} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-sm font-medium">Contact email</label>
          <Input id="email" type="email" value={form.email} onChange={update("email")} />
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => setSaved(true)}>Save changes</Button>
          {saved && <span className="text-sm text-emerald-600">Saved</span>}
        </div>
      </CardContent>
    </Card>
  )
}
