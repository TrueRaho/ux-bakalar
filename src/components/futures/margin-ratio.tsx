'use client'

import * as React from 'react'
import { AlertTriangle } from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

export function MarginRatioCard({ marginRatio }: { marginRatio: number }) {
  const getMarginColor = (ratio: number) => {
    if (ratio > 60) return 'text-success'
    if (ratio > 40) return 'text-yellow-500'
    return 'text-destructive'
  }

  return (
    <Card className={cn(
      "border-2",
      marginRatio < 40 && "border-destructive/50 bg-destructive/5"
    )}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Margin Ratio</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <div className={cn("text-4xl font-bold", getMarginColor(marginRatio))}>
              {marginRatio}%
            </div>
            {marginRatio < 40 && (
              <AlertTriangle className="size-5 text-destructive" />
            )}
          </div>
          <div className="space-y-2">
            <Progress
              value={marginRatio}
              className={cn(
                "h-3",
                marginRatio > 60 ? "bg-success/20" : marginRatio > 40 ? "bg-yellow-500/20" : "bg-destructive/20"
              )}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Critical</span>
              <span>Safe</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {marginRatio > 60 && "Your position is well-collateralized"}
            {marginRatio > 40 && marginRatio <= 60 && "Monitor your position closely"}
            {marginRatio <= 40 && "Immediate action required"}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
