'use client'

import * as React from 'react'
import { Play, Square } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useTradingMode } from '@/lib/trading-mode-context'
import { Button } from '@/components/ui/button'
import { FuturesBalance } from '@/components/futures/futures-balance'
import { PositionStatus } from '@/components/futures/position-status'
import { MarginRatioCard } from '@/components/futures/margin-ratio'
import { LiquidationPriceCard } from '@/components/futures/liquidation-price'
import { FundingRateCard } from '@/components/futures/funding-rate'
import { RiskAlert } from '@/components/futures/risk-alert'

export default function FuturesDashboard() {
  const { isBotRunning, toggleBot } = useTradingMode()
  const marginRatio = 45 // percentage

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Futures Overview</h1>
          <p className="text-muted-foreground">
            Monitor your leveraged positions and risk metrics
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button 
            variant={isBotRunning ? "destructive" : "default"}
            className="gap-2 w-full sm:w-32"
            onClick={toggleBot}
          >
            {isBotRunning ? (
              <>
                <Square className="size-4" />
                Stop Bot
              </>
            ) : (
              <>
                <Play className="size-4" />
                Start Bot
              </>
            )}
          </Button>
          <Badge variant="secondary" className="bg-warning/10 text-warning">
            FUTURES MODE
          </Badge>
        </div>
      </div>

      <RiskAlert marginRatio={marginRatio} />

      <div className="grid gap-4 md:grid-cols-2">
        <FuturesBalance />
        <PositionStatus />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MarginRatioCard marginRatio={marginRatio} />
        <LiquidationPriceCard />
        <FundingRateCard />
      </div>
    </div>
  )
}
