import { getOrders, requireStore } from "@/lib/data"
import { OrdersClient } from "@/components/dashboard/orders-client"

export default async function OrdersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const store = await requireStore(locale)
  const orders = await getOrders(store.id)

  return (
    <OrdersClient
      orders={orders.map((o) => ({
        id: o.id,
        customer: o.customer?.name ?? "Guest",
        customerPhone: o.customer?.phone,
        customerNotes: o.customer?.notes,
        items: o.items?.length || 0,
        itemsList: (o.items || []).map((item: any) => ({
          productName: item.product?.name || "Product",
          quantity: item.quantity || 1,
          price: item.price || 0,
        })),
        total: o.totalAmount || 0,
        date: o.createdAt ? new Date(o.createdAt).toISOString().slice(0, 10) : "",
        status: o.status || "PENDING",
      }))}
    />
  )
}
