'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function RiskLiquidationPriceCard() {
  const liquidationPrice = 40250

  return (
    <Card>
      <CardHeader>
        <CardTitle>Liquidation Price</CardTitle>
        <CardDescription>
          Price level at which your position will be automatically closed
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Liquidation Price</div>
              <div className="text-4xl font-bold text-destructive">
                ${liquidationPrice.toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Current Price</div>
              <div className="text-2xl font-semibold">
                $42,100
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">
            <div className="font-semibold">Distance to Liquidation: 4.4%</div>
            <div className="text-xs">
              Your position will be liquidated if BTC/USDT drops to ${liquidationPrice.toLocaleString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
