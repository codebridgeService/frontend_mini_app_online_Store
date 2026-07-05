import { NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const data = await res.json()
    return NextResponse.json(data, { status: res.status })
  } catch (error: any) {
    console.error("[REGISTER_PROXY_ERROR]", error)
    return NextResponse.json({ message: "Internal server error connecting to API" }, { status: 500 })
  }
}
