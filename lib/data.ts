import { cache } from "react"
import { getServerSession } from "next-auth"
import { authOptions } from "./auth"
import { redirect } from "next/navigation"
import { serverFetch } from "./api-client"

/** Get the current session user or redirect to /login */
export async function requireSession(locale = "en"): Promise<any> {
  const session = await getServerSession(authOptions)
  if (!session?.user) redirect(`/${locale}/login`)
  return session
}

/** Get the first store owned by the current user (memoized per server request) */
export const getCurrentStore = cache(async (): Promise<any> => {
  const session = await getServerSession(authOptions)
  if (!session?.user) return null
  try {
    const token = (session as any)?.accessToken
    const res = await serverFetch("/stores/me", {}, token)
    return res.store || null
  } catch (err) {
    console.error("[getCurrentStore] Error:", err)
    return null
  }
})

/** Require a store; redirect to settings if none exists yet */
export async function requireStore(locale = "en"): Promise<any> {
  await requireSession(locale)
  const store = await getCurrentStore()
  if (!store) {
    redirect(`/${locale}/dashboard/settings`)
  }
  return store
}

// ── Dashboard Overview Stats ──────────────────────────────────────────────────
export async function getDashboardStats(storeId: string): Promise<any> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch(`/stores/${storeId}/stats`, {}, token)
    return res.stats || {}
  } catch (err) {
    console.error("[getDashboardStats] Error:", err)
    return {
      totalOrders: 0,
      pendingOrders: 0,
      totalProducts: 0,
      lowStockProducts: 0,
      totalCustomers: 0,
      totalRevenue: 0,
      recentOrders: [],
      monthlyRevenue: [],
    }
  }
}

// ── Products ─────────────────────────────────────────────────────────────────
export async function getProducts(storeId: string): Promise<any[]> {
  try {
    const res = await serverFetch(`/products?storeId=${storeId}`)
    return res.products || []
  } catch (err) {
    console.error("[getProducts] Error:", err)
    return []
  }
}

export async function getProduct(id: string, storeId: string): Promise<any> {
  try {
    const res = await serverFetch(`/products/${id}?storeId=${storeId}`)
    return res.product || null
  } catch (err) {
    console.error("[getProduct] Error:", err)
    return null
  }
}

// ── Orders ───────────────────────────────────────────────────────────────────
export async function getOrders(storeId: string): Promise<any[]> {
  try {
    const res = await serverFetch(`/orders?storeId=${storeId}`)
    return res.orders || []
  } catch (err) {
    console.error("[getOrders] Error:", err)
    return []
  }
}

// ── Customers ─────────────────────────────────────────────────────────────────
export async function getCustomers(storeId: string): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch(`/stores/${storeId}/customers`, {}, token)
    return res.customers || []
  } catch (err) {
    console.error("[getCustomers] Error:", err)
    return []
  }
}

// ── Inventory (products with stock info) ─────────────────────────────────────
export async function getInventory(storeId: string): Promise<any[]> {
  try {
    const res = await serverFetch(`/products?storeId=${storeId}`)
    return res.products || []
  } catch (err) {
    console.error("[getInventory] Error:", err)
    return []
  }
}

// ── Invoices ─────────────────────────────────────────────────────────────────
export async function getInvoices(storeId: string): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch(`/stores/${storeId}/invoices`, {}, token)
    return res.invoices || []
  } catch (err) {
    console.error("[getInvoices] Error:", err)
    return []
  }
}

// ── Payments ─────────────────────────────────────────────────────────────────
export async function getPayments(storeId: string): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch(`/stores/${storeId}/payments`, {}, token)
    return res.payments || []
  } catch (err) {
    console.error("[getPayments] Error:", err)
    return []
  }
}

// ── Storefront Helpers ────────────────────────────────────────────────────────
export async function getStoreBySlug(slug: string): Promise<any> {
  try {
    const res = await serverFetch(`/stores/slug/${slug}`)
    return res.store || null
  } catch (err) {
    console.error("[getStoreBySlug] Error:", err)
    return null
  }
}

export async function getCategories(storeId: string): Promise<any[]> {
  try {
    const res = await serverFetch(`/stores/categories/list?storeId=${storeId}`)
    return res.categories || []
  } catch (err) {
    console.error("[getCategories] Error:", err)
    return []
  }
}

export async function getActiveProducts(storeId: string): Promise<any[]> {
  try {
    const res = await serverFetch(`/products?storeId=${storeId}&status=ACTIVE`)
    return res.products || []
  } catch (err) {
    console.error("[getActiveProducts] Error:", err)
    return []
  }
}

// ── Admin Helpers ─────────────────────────────────────────────────────────────
export async function getAdminStats(): Promise<any> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/stats", {}, token)
    return {
      totalStores: res.stats?.totalStores || 0,
      totalUsers: res.stats?.totalUsers || 0,
      recentStores: res.recentStores || [],
    }
  } catch (err) {
    console.error("[getAdminStats] Error:", err)
    return { totalStores: 0, totalUsers: 0, recentStores: [] }
  }
}

export async function getAllStoresAdmin(): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/stores", {}, token)
    return res.stores || []
  } catch (err) {
    console.error("[getAllStoresAdmin] Error:", err)
    return []
  }
}

export async function getAllUsersAdmin(): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/users", {}, token)
    return res.users || []
  } catch (err) {
    console.error("[getAllUsersAdmin] Error:", err)
    return []
  }
}

export async function getAdminPlans(): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/plans", {}, token)
    return res.plans || []
  } catch (err) {
    console.error("[getAdminPlans] Error:", err)
    return []
  }
}

export async function getAdminSubscriptions(): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/subscriptions", {}, token)
    const subscriptions = res.subscriptions || []
    return subscriptions.map((s: any) => ({
      ...s,
      currentPeriodStart: s.currentPeriodStart ? new Date(s.currentPeriodStart).toISOString() : new Date().toISOString(),
      currentPeriodEnd: s.currentPeriodEnd ? new Date(s.currentPeriodEnd).toISOString() : new Date().toISOString(),
      cancelledAt: s.cancelledAt ? new Date(s.cancelledAt).toISOString() : null,
      trialEndsAt: s.trialEndsAt ? new Date(s.trialEndsAt).toISOString() : null,
      createdAt: s.createdAt ? new Date(s.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: s.updatedAt ? new Date(s.updatedAt).toISOString() : new Date().toISOString(),
    }))
  } catch (err) {
    console.error("[getAdminSubscriptions] Error:", err)
    return []
  }
}

export async function getAdminPriceTiers(): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/b2b/tiers", {}, token)
    return res.tiers || []
  } catch (err) {
    console.error("[getAdminPriceTiers] Error:", err)
    return []
  }
}

export async function getAdminRFQs(): Promise<any[]> {
  const session = await getServerSession(authOptions)
  const token = (session as any)?.accessToken
  try {
    const res = await serverFetch("/admin/b2b/rfqs", {}, token)
    return res.rfqs || []
  } catch (err) {
    console.error("[getAdminRFQs] Error:", err)
    return []
  }
}
