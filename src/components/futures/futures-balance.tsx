'use client'

import * as React from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function FuturesBalance() {
  const unrealizedPnl = -125.50

  return (
    <Card>
      <CardHeader>
        <CardTitle>Futures Balance</CardTitle>
        <CardDescription>Available margin and unrealized PnL</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="text-sm text-muted-foreground">Total Balance</div>
          <div className="text-3xl font-bold">$8,450.00</div>
        </div>
        <div className="flex items-center justify-between rounded-lg border p-3">
          <div>
            <div className="text-sm text-muted-foreground">Unrealized PnL</div>
            <div className={cn(
              "text-xl font-semibold",
              unrealizedPnl >= 0 ? "text-success" : "text-destructive"
            )}>
              {unrealizedPnl >= 0 ? '+' : ''}{unrealizedPnl.toFixed(2)} USDT
            </div>
          </div>
          {unrealizedPnl >= 0 ? (
            <TrendingUp className="size-5 text-success" />
          ) : (
            <TrendingDown className="size-5 text-destructive" />
          )}
        </div>
      </CardContent>
    </Card>
  )
}
