'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function KeyConcepts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Key Concepts Explained</CardTitle>
        <CardDescription>
          Understanding important trading terms
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Margin Ratio</h3>
            <p className="text-sm text-muted-foreground">
              The percentage of your collateral relative to your position size. Higher is safer. Below 40% is critical risk.
            </p>
          </div>

          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Liquidation Price</h3>
            <p className="text-sm text-muted-foreground">
              The price level at which your position will be automatically closed to prevent further losses.
            </p>
          </div>

          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Funding Rate</h3>
            <p className="text-sm text-muted-foreground">
              Periodic payment between long and short traders. Negative means you pay, positive means you receive.
            </p>
          </div>

          <div className="space-y-2 rounded-lg border p-4">
            <h3 className="font-semibold">Unrealized PnL</h3>
            <p className="text-sm text-muted-foreground">
              Current profit or loss on open positions. Not final until the position is closed.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
