import { getAllStoresAdmin } from "@/lib/data"
import { AdminStoresClient } from "@/components/admin/admin-stores-client"

export default async function AdminStoresPage() {
  const stores = await getAllStoresAdmin()
  
  return <AdminStoresClient stores={stores} />
}
