'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useTradingMode } from '@/lib/trading-mode-context'

export function TradingModeSelection() {
  const { mode, setShowModeWarning } = useTradingMode()
  const router = useRouter()

  const handleEnableFutures = () => {
    setShowModeWarning(true)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trading Mode Selection</CardTitle>
        <CardDescription>
          Choose between safe spot trading or advanced futures trading
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg border p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">Current Mode</div>
              <div className="text-sm text-muted-foreground">
                {mode === 'spot' ? 'Spot Mode (Safe)' : 'Futures Mode (Advanced)'}
              </div>
            </div>
            <Badge
              variant="secondary"
              className={
                mode === 'spot'
                  ? 'bg-primary/10 text-primary'
                  : 'bg-warning/10 text-warning'
              }
            >
              {mode === 'spot' ? 'SPOT' : 'FUTURES'}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground">
            {mode === 'spot'
              ? 'Default: Spot Mode (Safe). Futures Mode requires confirmation and understanding of liquidation risks.'
              : 'You are currently in Futures Mode. This mode includes leverage and liquidation risk.'}
          </p>
        </div>

        {mode === 'spot' ? (
          <Button
            onClick={handleEnableFutures}
            variant="outline"
            className="w-full border-warning/20 text-warning hover:bg-warning/10 hover:text-warning"
          >
            Enable Futures Mode
          </Button>
        ) : (
          <Button
            onClick={() => {
              setShowModeWarning(false)
              router.push('/')
            }}
            variant="outline"
            className="w-full"
          >
            Switch to Spot Mode
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
