'use client'

import * as React from 'react'
import { AlertTriangle } from 'lucide-react'

export function HighRiskAlert() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-warning/20 bg-warning/5 p-4 text-sm text-warning">
      <AlertTriangle className="size-5" />
      <div>
        <div className="font-semibold">High Risk Settings</div>
        <div className="text-xs">
          Changes to these settings can significantly impact your liquidation risk.
        </div>
      </div>
    </div>
  )
}
