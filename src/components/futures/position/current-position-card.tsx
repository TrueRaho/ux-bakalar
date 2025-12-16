'use client'

import * as React from 'react'
import { Clock, TrendingDown, TrendingUp } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function CurrentPositionCard() {
  const currentPosition = {
    pair: 'BTC/USDT',
    side: 'Long',
    size: 0.25,
    entryPrice: 42500,
    markPrice: 42100,
    liquidationPrice: 40250,
    leverage: 5,
    margin: 2125,
    unrealizedPnl: -125.50,
  }

  const nextFunding = '3h 24m'

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Position</CardTitle>
        <CardDescription>
          Active position details and key metrics
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Trading Pair</span>
              <span className="font-semibold">{currentPosition.pair}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Side</span>
              <Badge variant="default" className="bg-success">
                {currentPosition.side}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Position Size</span>
              <span className="font-semibold">{currentPosition.size} BTC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Leverage</span>
              <Badge variant="secondary" className="bg-warning/10 text-warning">
                {currentPosition.leverage}x
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Margin</span>
              <span className="font-semibold">${currentPosition.margin.toLocaleString()}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Entry Price</span>
              <span className="font-semibold">${currentPosition.entryPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Mark Price</span>
              <span className="font-semibold">${currentPosition.markPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Liquidation Price</span>
              <span className="font-semibold text-destructive">
                ${currentPosition.liquidationPrice.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Unrealized PnL</span>
              <div className="flex items-center gap-2">
                <span className={cn(
                  "font-semibold",
                  currentPosition.unrealizedPnl >= 0 ? "text-success" : "text-destructive"
                )}>
                  {currentPosition.unrealizedPnl >= 0 ? '+' : ''}{currentPosition.unrealizedPnl.toFixed(2)} USDT
                </span>
                {currentPosition.unrealizedPnl >= 0 ? (
                  <TrendingUp className="size-4 text-success" />
                ) : (
                  <TrendingDown className="size-4 text-destructive" />
                )}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-warning/20 bg-warning/5 p-3">
              <div className="flex items-center gap-2 text-sm text-warning">
                <Clock className="size-4" />
                <span>Next funding: {nextFunding}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
