import { getAdminSubscriptions } from "@/lib/data"
import { AdminSubscriptionsClient } from "@/components/admin/admin-subscriptions-client"

export default async function AdminSubscriptionsPage() {
  const subscriptions = await getAdminSubscriptions()

  return <AdminSubscriptionsClient subscriptions={subscriptions} />
}
