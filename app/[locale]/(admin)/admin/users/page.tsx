import { getAllUsersAdmin } from "@/lib/data"
import { AdminUsersClient } from "@/components/admin/admin-users-client"

export default async function AdminUsersPage() {
  const users = await getAllUsersAdmin()
  
  return <AdminUsersClient users={users} />
}
