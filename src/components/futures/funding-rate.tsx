'use client'

import * as React from 'react'
import { Clock } from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function FundingRateCard() {
  const fundingRate = -0.0125
  const fundingCountdown = '3h 24m'

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Funding Rate</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className={cn(
            "text-3xl font-bold",
            fundingRate >= 0 ? "text-success" : "text-destructive"
          )}>
            {fundingRate >= 0 ? '+' : ''}{(fundingRate * 100).toFixed(3)}%
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="size-4" />
            <span>Next funding: {fundingCountdown}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            {fundingRate >= 0 ? 'You will receive funding' : 'You will pay funding'}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
