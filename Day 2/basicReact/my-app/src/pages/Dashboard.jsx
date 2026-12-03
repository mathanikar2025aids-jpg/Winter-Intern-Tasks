import { Users, DollarSign, ShoppingCart, Activity } from "lucide-react"
import StatCard from "@/components/StatCard"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"

const revenue = [
  { m: "Jun", v: 42 },
  { m: "Jul", v: 55 },
  { m: "Aug", v: 48 },
  { m: "Sep", v: 70 },
  { m: "Oct", v: 64 },
  { m: "Nov", v: 88 },
]

const activity = [
  { name: "Anitha R", action: "placed order #1042", tag: "Order", variant: "default" },
  { name: "Karthik V", action: "signed up", tag: "New user", variant: "success" },
  { name: "Divya M", action: "requested a refund", tag: "Refund", variant: "warning" },
  { name: "Suresh P", action: "updated billing details", tag: "Account", variant: "secondary" },
]

export default function Dashboard() {
  const max = Math.max(...revenue.map((r) => r.v))
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value="12,480" change={8.2} icon={Users} />
        <StatCard label="Revenue" value="₹4.8L" change={12.5} icon={DollarSign} />
        <StatCard label="Orders" value="1,284" change={-2.4} icon={ShoppingCart} />
        <StatCard label="Active now" value="342" change={4.1} icon={Activity} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
            <CardDescription>Monthly revenue in thousands (₹)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-52 items-end gap-3">
              {revenue.map((r) => (
                <div key={r.m} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md bg-primary/80 transition-colors hover:bg-primary"
                      style={{ height: `${(r.v / max) * 100}%` }}
                      title={`${r.v}k`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{r.m}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Latest events across the store</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activity.map((a) => (
              <div key={a.name} className="flex items-center gap-3">
                <Avatar name={a.name} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">
                    <span className="font-medium">{a.name}</span> {a.action}
                  </p>
                </div>
                <Badge variant={a.variant}>{a.tag}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
