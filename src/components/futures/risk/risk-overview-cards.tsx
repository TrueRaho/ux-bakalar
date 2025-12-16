'use client'

import * as React from 'react'
import { Info } from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

export function RiskOverviewCards() {
  const marginRatio = 45
  const maintenanceMargin = 850
  const unrealizedPnl = -125.50
  const fundingRate = -0.0125

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Margin Ratio</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="size-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs text-xs">
                    Percentage of your collateral relative to position size. Lower values indicate higher liquidation risk.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <div className={cn(
            "text-3xl font-bold",
            marginRatio > 60 ? "text-success" : marginRatio > 40 ? "text-yellow-500" : "text-destructive"
          )}>
            {marginRatio}%
          </div>
          <Progress
            value={marginRatio}
            className={cn(
              "mt-2 h-2",
              marginRatio > 60 ? "bg-success/20" : marginRatio > 40 ? "bg-yellow-500/20" : "bg-destructive/20"
            )}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Maintenance Margin</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="size-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs text-xs">
                    Minimum collateral required to keep your position open. If your balance falls below this, liquidation occurs.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            ${maintenanceMargin.toFixed(2)}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Required to maintain position
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Unrealized PnL</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="size-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs text-xs">
                    Current profit or loss on your open position. This affects your available margin.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <div className={cn(
            "text-3xl font-bold",
            unrealizedPnl >= 0 ? "text-success" : "text-destructive"
          )}>
            {unrealizedPnl >= 0 ? '+' : ''}{unrealizedPnl.toFixed(2)}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            USDT
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Funding Rate</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="size-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs text-xs">
                    Periodic payment between long and short positions. Negative means you pay, positive means you receive.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent>
          <div className={cn(
            "text-3xl font-bold",
            fundingRate >= 0 ? "text-success" : "text-destructive"
          )}>
            {fundingRate >= 0 ? '+' : ''}{(fundingRate * 100).toFixed(3)}%
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Next in 3h 24m
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
