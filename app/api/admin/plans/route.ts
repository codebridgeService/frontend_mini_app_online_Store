import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session || ((session.user as any)?.role !== "ADMIN" && (session.user as any)?.role !== "SUPER_ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const token = (session as any)?.accessToken
  const res = await fetch(`${API_BASE_URL}/admin/plans`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  })
  const data = await res.json()
  return NextResponse.json(data.plans || [])
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session || ((session.user as any)?.role !== "ADMIN" && (session.user as any)?.role !== "SUPER_ADMIN")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const token = (session as any)?.accessToken
  const body = await req.json()
  const res = await fetch(`${API_BASE_URL}/admin/plans`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  return NextResponse.json(data.plan || data, { status: res.status })
}
