"use client"

import { useState } from "react"
import { FileText, CheckCircle, Clock, XCircle, DollarSign, Store, User, MessageSquare } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const statusBadge: Record<string, { label: string; color: string; icon: any }> = {
  SUBMITTED: { label: "Submitted", color: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300", icon: Clock },
  UNDER_REVIEW: { label: "Under Review", color: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300", icon: Clock },
  QUOTED: { label: "Quoted", color: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300", icon: DollarSign },
  ACCEPTED: { label: "Accepted", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300", icon: CheckCircle },
  REJECTED: { label: "Rejected", color: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300", icon: XCircle },
}

export function AdminRFQsClient({ initialRFQs }: { initialRFQs: any[] }) {
  const [rfqs, setRfqs] = useState(initialRFQs)
  const [loadingId, setLoadingId] = useState<string | null>(null)
  const [quoteAmounts, setQuoteAmounts] = useState<Record<string, string>>({})

  const handleUpdateStatus = async (id: string, status: string, quotedPrice?: number) => {
    setLoadingId(id)
    try {
      const res = await fetch(`/api/admin/b2b/rfqs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, quotedPrice }),
      })
      const data = await res.json()
      if (res.ok && data.rfq) {
        setRfqs(rfqs.map((r) => (r.id === id ? { ...r, ...data.rfq } : r)))
      }
    } catch (err) {
      console.error("Failed to update RFQ", err)
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Wholesale RFQs (Request for Quotes)</h1>
        <p className="text-muted-foreground mt-1">
          Review bulk price inquiries submitted by B2B buyers and issue negotiated quotations.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total RFQs", value: rfqs.length, color: "text-foreground" },
          { label: "Pending Review", value: rfqs.filter((r) => r.status === "SUBMITTED" || r.status === "UNDER_REVIEW").length, color: "text-blue-600 dark:text-blue-400" },
          { label: "Quoted", value: rfqs.filter((r) => r.status === "QUOTED").length, color: "text-purple-600 dark:text-purple-400" },
          { label: "Accepted Orders", value: rfqs.filter((r) => r.status === "ACCEPTED").length, color: "text-emerald-600 dark:text-emerald-400" },
        ].map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
              <p className={`text-2xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card border-border text-card-foreground">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-500" />
            Quotation Requests
          </CardTitle>
          <CardDescription>Manage volume pricing negotiations between buyers and sellers.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="font-semibold">RFQ #</TableHead>
                <TableHead className="font-semibold">Buyer</TableHead>
                <TableHead className="font-semibold">Target Store</TableHead>
                <TableHead className="font-semibold">Items & Target Price</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rfqs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 text-muted-foreground/50" />
                    No RFQs have been submitted yet. When buyers request bulk quotes, they will appear here.
                  </TableCell>
                </TableRow>
              ) : (
                rfqs.map((r) => {
                  const statusInfo = statusBadge[r.status] || statusBadge.SUBMITTED
                  const StatusIcon = statusInfo.icon
                  return (
                    <TableRow key={r.id} className="border-border">
                      <TableCell className="font-mono font-semibold text-primary">{r.rfqNumber || `RFQ-${r.id.slice(-6)}`}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-muted-foreground" />
                            {r.user?.name || "Anonymous Buyer"}
                          </span>
                          <span className="text-xs text-muted-foreground">{r.user?.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1.5 font-medium text-muted-foreground">
                          <Store className="h-3.5 w-3.5 text-purple-500" />
                          {r.store?.name || "Platform Direct"}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          {r.items?.map((item: any) => (
                            <div key={item.id} className="flex items-center justify-between gap-4 bg-muted/40 px-2 py-1 rounded">
                              <span>
                                <span className="font-semibold">{item.quantity}x</span> {item.product?.name}
                              </span>
                              <span className="text-muted-foreground font-mono text-xs">
                                Target: ${item.targetPrice} | List: ${item.product?.sellPrice}
                              </span>
                            </div>
                          )) || <span className="text-muted-foreground">General Wholesale Inquiry</span>}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${statusInfo.color} flex items-center gap-1 w-fit`}>
                          <StatusIcon className="h-3 w-3" />
                          {statusInfo.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          {r.status === "SUBMITTED" || r.status === "UNDER_REVIEW" ? (
                            <>
                              <Input
                                type="number"
                                placeholder="Quote $"
                                className="w-24 h-8 text-xs font-mono"
                                value={quoteAmounts[r.id] || ""}
                                onChange={(e) => setQuoteAmounts({ ...quoteAmounts, [r.id]: e.target.value })}
                              />
                              <Button
                                size="sm"
                                disabled={loadingId === r.id || !quoteAmounts[r.id]}
                                onClick={() => handleUpdateStatus(r.id, "QUOTED", Number(quoteAmounts[r.id]))}
                                className="h-8 bg-indigo-600 hover:bg-indigo-700 text-white text-xs"
                              >
                                {loadingId === r.id ? "..." : "Send Quote"}
                              </Button>
                            </>
                          ) : (
                            <Badge variant="outline" className="text-xs font-mono">
                              Quoted: ${r.totalAmount || 0}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
