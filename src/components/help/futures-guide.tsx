'use client'

import * as React from 'react'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function FuturesGuide() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-warning/10 text-warning">
            FUTURES MODE
          </Badge>
          <CardTitle>How the Futures Bot Works</CardTitle>
        </div>
        <CardDescription>
          Advanced leveraged trading with risk management
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning font-semibold">
              1
            </div>
            <div>
              <h3 className="font-semibold">Leveraged Position Management</h3>
              <p className="text-sm text-muted-foreground">
                The bot opens leveraged positions (up to 10x) to amplify potential returns. It continuously monitors margin ratio and liquidation risk.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning font-semibold">
              2
            </div>
            <div>
              <h3 className="font-semibold">Risk Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Real-time tracking of margin ratio, liquidation price, and funding rates. Automatic position reduction if risk thresholds are breached.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning font-semibold">
              3
            </div>
            <div>
              <h3 className="font-semibold">Funding Rate Optimization</h3>
              <p className="text-sm text-muted-foreground">
                The bot considers funding rates when entering and exiting positions to minimize costs and maximize profitability.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-warning/20 bg-warning/5 p-4">
          <div className="mb-3 flex items-center gap-2 font-semibold text-warning">
            <AlertTriangle className="size-5" />
            <span>Futures Mode Risks</span>
          </div>
          <ul className="space-y-2 text-sm text-warning">
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0" />
              <span>Liquidation risk - positions can be forcibly closed if margin is insufficient</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0" />
              <span>Leverage amplifies both gains and losses</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0" />
              <span>Funding rate payments can accumulate over time</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0" />
              <span>Requires active monitoring and understanding of derivatives</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
