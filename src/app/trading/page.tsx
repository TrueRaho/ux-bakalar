'use client'

import * as React from 'react'
import { AlertCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RiskControls } from '@/components/trading/risk-controls'
import { BehaviourRules } from '@/components/trading/behaviour-rules'

export default function SpotTradingSettings() {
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
        <h1 className="text-3xl font-bold tracking-tight">Trading Settings</h1>
        <p className="text-muted-foreground">
          Configure your spot trading parameters and risk controls
        </p>
      </div>

      <RiskControls />
      <BehaviourRules />

      <div className="flex items-center gap-2 rounded-lg border border-warning/20 bg-warning/5 p-4 text-sm text-warning">
        <AlertCircle className="size-4" />
        <p>
          Changes to risk settings will apply to new positions only. Existing positions will follow previous rules.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end sm:gap-4">
        <Button variant="outline" className="w-full sm:w-auto">Reset to Defaults</Button>
        <Button className="w-full sm:w-auto" onClick={handleUpdate} disabled={isLoading}>
          {isLoading && <Loader2 className="size-4 animate-spin" />}
          Save Changes
        </Button>
      </div>
    </div>
  )
}
