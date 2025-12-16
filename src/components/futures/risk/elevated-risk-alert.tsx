'use client'

import * as React from 'react'
import { AlertTriangle } from 'lucide-react'

export function ElevatedRiskAlert({ marginRatio }: { marginRatio: number }) {
  if (marginRatio >= 50) return null

  return (
    <div className="flex items-center gap-3 rounded-lg border border-warning/20 bg-warning/5 p-4 text-sm text-warning">
      <AlertTriangle className="size-5" />
      <div>
        <div className="font-semibold">Elevated Risk Level</div>
        <div className="text-xs">
          Your margin ratio is approaching critical levels. Consider adding margin or reducing position size.
        </div>
      </div>
    </div>
  )
}
