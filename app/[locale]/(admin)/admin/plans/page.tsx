import { getAdminPlans } from "@/lib/data"
import { AdminPlansClient } from "@/components/admin/admin-plans-client"

export default async function AdminPlansPage() {
  const plans = await getAdminPlans()

  return <AdminPlansClient plans={plans} />
}
