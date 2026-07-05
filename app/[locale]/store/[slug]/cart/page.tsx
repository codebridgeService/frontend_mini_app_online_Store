import { notFound } from "next/navigation"
import { getStoreBySlug } from "@/lib/data"
import { CartClient } from "@/components/storefront/cart-client"

export default async function CartPage({ 
  params 
}: { 
  params: Promise<{ locale: string; slug: string }> 
}) {
  const { slug } = await params

  const store = await getStoreBySlug(slug)
  if (!store) {
    notFound()
  }

  return (
    <CartClient store={store} />
  )
}
