import { NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export async function GET() {
  try {
    const res = await fetch(`${API_BASE_URL}/stores/hero-preview`, {
      cache: "no-store",
    })

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch preview data from backend" },
        { status: res.status }
      )
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("[hero-preview proxy error]", error)
    return NextResponse.json(
      { error: "Failed to load preview data" },
      { status: 500 }
    )
  }
}
