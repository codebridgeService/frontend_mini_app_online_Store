import { notFound } from "next/navigation"
import { getStoreBySlug, getProduct } from "@/lib/data"
import { ProductClient } from "@/components/storefront/product-client"

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ locale: string; slug: string; productId: string }> 
}) {
  const { slug, productId } = await params

  // 1. Fetch Store
  const store = await getStoreBySlug(slug)
  if (!store) {
    notFound()
  }

  // 2. Fetch Product
  const product = await getProduct(productId, store.id)
  if (!product) {
    notFound()
  }

  return (
    <ProductClient product={product} store={store} />
  )
}
