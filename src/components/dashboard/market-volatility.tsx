'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function MarketVolatilityCard() {
  return (
    <Card className="min-w-0">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          Market Volatility
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-2xl font-bold">Medium</div>
          <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20">
            Moderate Risk
          </Badge>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Market is showing moderate fluctuations. Standard trading rules apply.
        </p>
      </CardContent>
    </Card>
  )
}
