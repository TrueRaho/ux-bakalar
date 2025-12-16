'use client'

import * as React from 'react'
import { CurrentPositionCard } from '@/components/futures/position/current-position-card'
import { FundingHistoryTable } from '@/components/futures/position/funding-history-table'
import { ExecutionLogTable } from '@/components/futures/position/execution-log-table'

export default function PositionMetrics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Position Metrics</h1>
        <p className="text-muted-foreground">
          Detailed information about your current futures position
        </p>
      </div>

      <CurrentPositionCard />
      <FundingHistoryTable />
      <ExecutionLogTable />
    </div>
  )
}
