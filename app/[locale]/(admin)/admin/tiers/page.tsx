import { getAdminPriceTiers } from "@/lib/data"
import { AdminTiersClient } from "@/components/admin/admin-tiers-client"

export default async function AdminTiersPage() {
  const tiers = await getAdminPriceTiers()
  return <AdminTiersClient initialTiers={tiers} />
}
