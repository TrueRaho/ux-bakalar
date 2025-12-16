'use client'

import * as React from 'react'
import { AlertTriangle } from 'lucide-react'

export function RiskAlert({ marginRatio }: { marginRatio: number }) {
  if (marginRatio >= 40) return null

  return (
    <div className="flex items-center gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
      <AlertTriangle className="size-5 animate-pulse" />
      <div>
        <div className="font-semibold">High Liquidation Risk</div>
        <div className="text-xs">
          Your margin ratio is critically low. Consider reducing position size or adding margin.
        </div>
      </div>
    </div>
  )
}
