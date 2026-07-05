import { notFound } from "next/navigation"
import { getStoreBySlug, getCategories, getActiveProducts } from "@/lib/data"
import { StorefrontClient } from "@/components/storefront/storefront-client"

export default async function StorefrontPage({ 
  params 
}: { 
  params: Promise<{ locale: string; slug: string }> 
}) {
  const { slug } = await params

  // 1. Fetch Store
  const store = await getStoreBySlug(slug)
  if (!store) {
    notFound()
  }

  // 2. Fetch Categories
  const categories = await getCategories(store.id)

  // 3. Fetch Products
  const products = await getActiveProducts(store.id)

  return (
    <StorefrontClient 
      store={store} 
      categories={categories} 
      products={products} 
    />
  )
}
