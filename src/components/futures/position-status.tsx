'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function PositionStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Position Status</CardTitle>
        <CardDescription>Current open position details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Pair</span>
          <span className="font-medium">BTC/USDT</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Position Size</span>
          <span className="font-medium">0.25 BTC</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Entry Price</span>
          <span className="font-medium">$42,500.00</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Leverage</span>
          <Badge variant="secondary" className="bg-warning/10 text-warning">
            5x
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
