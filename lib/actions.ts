"use server"

import { revalidatePath } from "next/cache"
import { requireStore } from "./data"
import { serverFetch } from "./api-client"
import { getServerSession } from "next-auth"
import { authOptions } from "./auth"

async function getToken() {
  const session = await getServerSession(authOptions)
  return (session as any)?.accessToken
}

// --- Products ---

export async function createProduct(data: {
  name: string
  description?: string
  sku?: string
  barcode?: string
  costPrice: number
  sellPrice: number
  stockQty: number
  status: string
  categoryId?: string
  brandId?: string
  images?: string[]
  variants: { name: string; value: string; price: number }[]
}) {
  const store = await requireStore()
  const token = await getToken()

  const payload = {
    ...data,
    storeId: store.id,
  }

  const res = await serverFetch("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  }, token)

  revalidatePath("/[locale]/dashboard/products", "layout")
  return { success: true, product: res.product }
}

export async function updateProduct(id: string, data: any) {
  const token = await getToken()

  const res = await serverFetch(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  }, token)

  revalidatePath("/[locale]/dashboard/products", "layout")
  return { success: true, product: res.product }
}

export async function deleteProduct(id: string) {
  const token = await getToken()

  await serverFetch(`/products/${id}`, {
    method: "DELETE",
  }, token)

  revalidatePath("/[locale]/dashboard/products", "layout")
  return { success: true }
}

// --- Store Settings ---

export async function updateStore(data: {
  name: string
  slug: string
  currency: string
  language: string
  bakongLink?: string
  abaMerchantLink?: string
  telegramBot?: string
}) {
  const store = await requireStore()
  const token = await getToken()

  const res = await serverFetch(`/stores/${store.id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  }, token)

  const updated = res.store

  // Auto-register the Telegram webhook after saving a new token
  if (data.telegramBot) {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.NEXTAUTH_URL || ""
    const webhookUrl = `${appUrl}/api/telegram?storeId=${store.id}`
    try {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${data.telegramBot}/setWebhook`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: webhookUrl }),
        }
      )
      const result = await tgRes.json()
      if (!result.ok) {
        console.error("[setWebhook] Telegram error:", result.description)
        revalidatePath("/[locale]/dashboard/settings", "layout")
        return { success: false, error: `Telegram setWebhook failed: ${result.description}` }
      }
    } catch (err) {
      console.error("[setWebhook] Network error:", err)
      revalidatePath("/[locale]/dashboard/settings", "layout")
      return { success: false, error: "Could not reach Telegram API" }
    }
  }

  revalidatePath("/[locale]/dashboard/settings", "layout")
  return { success: true, store: updated }
}

// --- Customers ---

export async function createCustomer(data: { name: string; email?: string; phone?: string; notes?: string }) {
  const store = await requireStore()
  const token = await getToken()

  const payload = {
    ...data,
    storeId: store.id,
  }

  const res = await serverFetch("/stores/customers", {
    method: "POST",
    body: JSON.stringify(payload),
  }, token)

  revalidatePath("/[locale]/dashboard/customers", "layout")
  return { success: true, customer: res.customer }
}

export async function updateCustomer(id: string, data: any) {
  const token = await getToken()

  const res = await serverFetch(`/stores/customers/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  }, token)

  revalidatePath("/[locale]/dashboard/customers", "layout")
  return { success: true, customer: res.customer }
}

export async function deleteCustomer(id: string) {
  const token = await getToken()

  await serverFetch(`/stores/customers/${id}`, {
    method: "DELETE",
  }, token)

  revalidatePath("/[locale]/dashboard/customers", "layout")
  return { success: true }
}

// --- Orders ---

export async function updateOrderStatus(id: string, status: any) {
  const token = await getToken()

  const res = await serverFetch(`/orders/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status }),
  }, token)

  revalidatePath("/[locale]/dashboard/orders", "layout")
  return { success: true, order: res.order }
}

export async function deleteOrder(id: string) {
  const token = await getToken()

  await serverFetch(`/orders/${id}`, {
    method: "DELETE",
  }, token)

  revalidatePath("/[locale]/dashboard/orders", "layout")
  return { success: true }
}

// --- Categories & Brands ---

export async function getOrCreateCategory(name: string) {
  const store = await requireStore()
  const token = await getToken()
  if (!name.trim()) return null

  try {
    const res = await serverFetch("/stores/categories", {
      method: "POST",
      body: JSON.stringify({ storeId: store.id, name }),
    }, token)
    return res.category || null
  } catch (err) {
    console.error("[getOrCreateCategory] Error:", err)
    return null
  }
}

export async function getOrCreateBrand(name: string) {
  const store = await requireStore()
  const token = await getToken()
  if (!name.trim()) return null

  try {
    const res = await serverFetch("/stores/brands", {
      method: "POST",
      body: JSON.stringify({ storeId: store.id, name }),
    }, token)
    return res.brand || null
  } catch (err) {
    console.error("[getOrCreateBrand] Error:", err)
    return null
  }
}

// --- Storefront Actions (Public / Customer facing) ---

export async function createStorefrontOrder(data: {
  storeId: string
  customer: {
    name: string
    phone: string
    address?: string
  }
  items: { productId: string; quantity: number; price: number }[]
  paymentMethod: string
  totalAmount: number
}) {
  try {
    const res = await serverFetch("/orders/storefront", {
      method: "POST",
      body: JSON.stringify(data),
    })

    if (res.success && res.order) {
      return { success: true, orderId: res.order.id }
    }
    return { success: false, error: res.error || "Failed to process order" }
  } catch (error: any) {
    console.error("Failed to create storefront order:", error)
    return { success: false, error: error.message || "Failed to process order" }
  }
}
