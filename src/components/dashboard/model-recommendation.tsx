'use client'

import * as React from 'react'
import { TrendingUp } from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function ModelRecommendationCard() {
  return (
    <Card className="min-w-0">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">
          Model Recommendation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
          <TrendingUp className="size-5 text-primary" />
          <div className="font-medium">Accumulate</div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Bot suggests accumulating positions on dips. Volatility is within safe range.
        </p>
      </CardContent>
    </Card>
  )
}
