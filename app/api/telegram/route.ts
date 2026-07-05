import { NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

// Proxy POST /api/telegram?storeId=xxx to backend Express API
export async function POST(req: NextRequest) {
  try {
    const storeId = req.nextUrl.searchParams.get("storeId")
    if (!storeId) {
      return NextResponse.json({ ok: false, error: "Missing storeId" }, { status: 400 })
    }

    const body = await req.json().catch(() => ({}))

    const res = await fetch(`${API_BASE_URL}/telegram?storeId=${storeId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const data = await res.json().catch(() => ({ ok: res.ok }))
    return NextResponse.json(data, { status: res.status })
  } catch (err) {
    console.error("[Telegram Webhook Proxy Error]", err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
