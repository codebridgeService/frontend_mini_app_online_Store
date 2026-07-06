import { getAdminRFQs } from "@/lib/data"
import { AdminRFQsClient } from "@/components/admin/admin-rfqs-client"

export default async function AdminRFQsPage() {
  const rfqs = await getAdminRFQs()
  return <AdminRFQsClient initialRFQs={rfqs} />
}
