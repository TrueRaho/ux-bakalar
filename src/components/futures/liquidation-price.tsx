'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function LiquidationPriceCard() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Liquidation Price</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-3xl font-bold text-destructive">
            $40,250.00
          </div>
          <div className="text-sm text-muted-foreground">
            Current: $42,100.00
          </div>
          <div className="rounded-lg border border-warning/20 bg-warning/5 p-2 text-xs text-warning">
            Position will be liquidated if price reaches this level
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
