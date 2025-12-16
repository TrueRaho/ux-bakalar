'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function LiquidationProtection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Liquidation Protection</CardTitle>
        <CardDescription>
          Automatic risk management controls
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="min-margin">Minimum Margin Ratio (%)</Label>
          <Input
            id="min-margin"
            type="number"
            placeholder="50"
            defaultValue="50"
          />
          <p className="text-xs text-muted-foreground">
            Bot will reduce position size if margin ratio falls below this threshold
          </p>
        </div>

        <div className="flex items-center justify-between space-x-4">
          <div className="flex flex-col space-y-1">
            <Label>Auto-reduce position size</Label>
            <span className="text-xs text-muted-foreground">
              Automatically close partial position when at risk
            </span>
          </div>
          <Switch defaultChecked />
        </div>
      </CardContent>
    </Card>
  )
}
