import { Trash2 } from "lucide-react"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const statusVariant = { Active: "success", Pending: "warning", Suspended: "destructive" }

export default function UserTable({ users, onDelete }) {
  if (users.length === 0) {
    return <p className="p-8 text-center text-sm text-muted-foreground">No users match your search. Try a different name or email.</p>
  }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Joined</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((u) => (
          <TableRow key={u.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Avatar name={u.name} />
                <div>
                  <p className="font-medium leading-none">{u.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{u.email}</p>
                </div>
              </div>
            </TableCell>
            <TableCell>{u.role}</TableCell>
            <TableCell>
              <Badge variant={statusVariant[u.status]}>{u.status}</Badge>
            </TableCell>
            <TableCell className="text-muted-foreground">{u.joined}</TableCell>
            <TableCell className="text-right">
              <Button variant="ghost" size="icon" onClick={() => onDelete(u.id)} aria-label={`Delete ${u.name}`}>
                <Trash2 className="text-destructive" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
