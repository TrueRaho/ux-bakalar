'use client'

import * as React from 'react'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HistoryTable } from '@/components/history/history-table'

export default function SpotHistory() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Spot History</h1>
          <p className="text-muted-foreground">
            View and analyze your past trading performance
          </p>
        </div>
        <Button variant="outline" className="gap-2 w-full sm:w-auto">
          <Download className="size-4" />
          Download CSV
        </Button>
      </div>

      <HistoryTable />
    </div>
  )
}
