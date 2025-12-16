'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { HighRiskAlert } from '@/components/futures/trading/high-risk-alert'
import { LeverageSettings } from '@/components/futures/trading/leverage-settings'
import { LiquidationProtection } from '@/components/futures/trading/liquidation-protection'
import { FundingControls } from '@/components/futures/trading/funding-controls'
import { ExposureLimits } from '@/components/futures/trading/exposure-limits'
import { Loader2 } from 'lucide-react'

export default function FuturesTradingSettings() {
  const [isLoading, setIsLoading] = React.useState(false)

  const handleUpdate = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Advanced Futures Settings</h1>
        <p className="text-muted-foreground">
          Configure leverage, margin, and risk parameters
        </p>
      </div>

      <HighRiskAlert />
      <LeverageSettings />
      <LiquidationProtection />
      <FundingControls />
      <ExposureLimits />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end sm:gap-4">
        <Button variant="outline" className="w-full sm:w-auto">Reset to Defaults</Button>
        <Button className="w-full bg-warning text-warning-foreground hover:bg-warning/90 sm:w-auto" onClick={handleUpdate} disabled={isLoading}>
          {isLoading && <Loader2 className="size-4 animate-spin" />}
          Save Changes
        </Button>
      </div>
    </div>
  )
}
