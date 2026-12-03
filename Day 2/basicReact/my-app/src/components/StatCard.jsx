import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function StatCard({ label, value, change, icon: Icon }) {
  const positive = change >= 0
  return (
    <Card>
      <CardContent className="flex items-start justify-between pt-5">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
          <p className={cn("mt-1 text-xs font-medium", positive ? "text-emerald-600" : "text-red-600")}>
            {positive ? "+" : ""}
            {change}% vs last month
          </p>
        </div>
        <div className="rounded-md bg-accent p-2 text-accent-foreground">
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  )
}
