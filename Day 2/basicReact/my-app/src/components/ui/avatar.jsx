import * as React from "react"
import { cn } from "@/lib/utils"

function Avatar({ name = "", className, ...props }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
  return (
    <div
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-accent-foreground",
        className
      )}
      {...props}
    >
      {initials}
    </div>
  )
}

export { Avatar }
