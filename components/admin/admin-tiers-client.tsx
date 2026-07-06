"use client"

import { useState } from "react"
import { Layers, Plus, Percent, DollarSign, Users, CheckCircle2, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AdminTiersClient({ initialTiers }: { initialTiers: any[] }) {
  const [tiers, setTiers] = useState(initialTiers)
  const [name, setName] = useState("")
  const [discount, setDiscount] = useState("")
  const [minAmount, setMinAmount] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !discount) return
    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/admin/b2b/tiers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          discountPercentage: Number(discount),
          minOrderAmount: Number(minAmount) || 0,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to create tier")

      setTiers([...tiers, data.tier || data])
      setName("")
      setDiscount("")
      setMinAmount("")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Wholesale Price Tiers</h1>
        <p className="text-muted-foreground mt-1">
          Define automated volume discount brackets and minimum order thresholds for B2B buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border-indigo-500/20 text-card-foreground md:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Plus className="h-5 w-5 text-indigo-500" />
              Create New Tier
            </CardTitle>
            <CardDescription>Add a new wholesale discount level.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-4">
              {error && <p className="text-sm text-red-500 bg-red-50 dark:bg-red-950/50 p-2 rounded">{error}</p>}
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase">Tier Name</label>
                <Input
                  placeholder="e.g. Platinum Wholesale"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase">Discount (%)</label>
                <div className="relative mt-1">
                  <Percent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="e.g. 25"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    required
                    min="0"
                    max="100"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase">Min Order Amount ($)</label>
                <div className="relative mt-1">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="e.g. 1000"
                    value={minAmount}
                    onChange={(e) => setMinAmount(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground">
                {loading ? "Creating..." : "Create Tier"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-card border-border text-card-foreground md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Layers className="h-5 w-5 text-purple-500" />
              Active Discount Brackets
            </CardTitle>
            <CardDescription>Tiers assigned to verified wholesale buyers.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="font-semibold">Tier Name</TableHead>
                  <TableHead className="font-semibold">Discount</TableHead>
                  <TableHead className="font-semibold">Min Order</TableHead>
                  <TableHead className="font-semibold">Assigned Buyers</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tiers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                      No price tiers created yet. Create your first tier on the left.
                    </TableCell>
                  </TableRow>
                ) : (
                  tiers.map((t) => (
                    <TableRow key={t.id} className="border-border">
                      <TableCell className="font-semibold flex items-center gap-2">
                        <Shield className="h-4 w-4 text-primary" />
                        {t.name}
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          {t.discountPercentage}% OFF
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        ${t.minOrderAmount ? t.minOrderAmount.toLocaleString() : "0"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {t._count?.buyers || 0} buyers
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
