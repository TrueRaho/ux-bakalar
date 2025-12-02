'use client'

import * as React from 'react'
import { Activity, Play, Square } from 'lucide-react'
import { useTradingMode } from '@/lib/trading-mode-context'
import { Button } from '@/components/ui/button'
import { PortfolioOverview } from '@/components/dashboard/portfolio-overview'
import { MarketVolatilityCard } from '@/components/dashboard/market-volatility'
import { ModelRecommendationCard } from '@/components/dashboard/model-recommendation'
import { RecentSpotTrades } from '@/components/dashboard/recent-trades'

export default function SpotDashboard() {
  const { isBotRunning, toggleBot } = useTradingMode()

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Spot Dashboard</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <Activity className="size-4" />
            <span>System Status: {isBotRunning ? 'Running' : 'Stopped'}</span>
          </div>
        </div>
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
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <PortfolioOverview />

        <div className="grid min-w-0 gap-4">
          <MarketVolatilityCard />
          <ModelRecommendationCard />
        </div>
      </div>

      <RecentSpotTrades />
    </div>
  )
}
