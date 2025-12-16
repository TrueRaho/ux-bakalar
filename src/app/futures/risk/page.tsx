'use client'

import * as React from 'react'
import { ElevatedRiskAlert } from '@/components/futures/risk/elevated-risk-alert'
import { RiskOverviewCards } from '@/components/futures/risk/risk-overview-cards'
import { RiskLiquidationPriceCard } from '@/components/futures/risk/liquidation-price-card'
import { MarginRatioHistory } from '@/components/futures/risk/margin-ratio-history'

export default function FuturesRisk() {
  const marginRatio = 45

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Risk Overview</h1>
        <p className="text-muted-foreground">
          Monitor your futures position risk metrics
        </p>
      </div>

      <ElevatedRiskAlert marginRatio={marginRatio} />
      <RiskOverviewCards />
      <RiskLiquidationPriceCard />
      <MarginRatioHistory />
    </div>
  )
}
