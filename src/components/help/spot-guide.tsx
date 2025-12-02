'use client'

import * as React from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function SpotGuide() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            SPOT MODE
          </Badge>
          <CardTitle>How the Spot Bot Works</CardTitle>
        </div>
        <CardDescription>
          Safe, beginner-friendly automated trading
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              1
            </div>
            <div>
              <h3 className="font-semibold">Market Analysis</h3>
              <p className="text-sm text-muted-foreground">
                The bot continuously monitors market conditions, volatility, and price movements across multiple trading pairs.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              2
            </div>
            <div>
              <h3 className="font-semibold">Signal Generation</h3>
              <p className="text-sm text-muted-foreground">
                When favorable conditions are detected, the bot generates buy or sell signals based on your risk settings and market trends.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              3
            </div>
            <div>
              <h3 className="font-semibold">Execution & Management</h3>
              <p className="text-sm text-muted-foreground">
                Trades are executed automatically within your defined risk limits. The bot manages positions and exits based on profit targets or stop losses.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border bg-muted/30 p-4">
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <CheckCircle2 className="size-5 text-success" />
            <span>Spot Mode Benefits</span>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>No liquidation risk - you own the assets outright</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>Simple to understand and manage</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>Automatic volatility protection</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>Suitable for beginners and conservative traders</span>
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
