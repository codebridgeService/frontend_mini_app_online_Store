import { notFound } from "next/navigation"
import { getStoreBySlug } from "@/lib/data"
import { CheckoutClient } from "@/components/storefront/checkout-client"

export default async function CheckoutPage({ 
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
    <CheckoutClient store={store} />
  )
}
