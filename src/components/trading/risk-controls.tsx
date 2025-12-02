'use client'

import * as React from 'react'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function RiskControls() {
  const [riskLevel, setRiskLevel] = React.useState([50])
  const [capitalAllocation, setCapitalAllocation] = React.useState([80])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Controls</CardTitle>
        <CardDescription>
          Set limits for your trading activity
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Risk Level</Label>
            <span className="text-sm font-medium text-muted-foreground">
              {riskLevel}%
            </span>
          </div>
          <Slider
            value={riskLevel}
            onValueChange={setRiskLevel}
            max={100}
            step={1}
            className="[&>.bg-primary]:bg-primary"
          />
          <p className="text-xs text-muted-foreground">
            Higher risk levels allow for more aggressive entry points but increase potential drawdown.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="daily-loss">Daily Loss Limit ($)</Label>
            <Input
              id="daily-loss"
              type="number"
              placeholder="100"
              defaultValue="500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="max-drawdown">Max Drawdown (%)</Label>
            <Input
              id="max-drawdown"
              type="number"
              placeholder="5"
              defaultValue="10"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Capital Allocation</Label>
            <span className="text-sm font-medium text-muted-foreground">
              {capitalAllocation}%
            </span>
          </div>
          <Slider
            value={capitalAllocation}
            onValueChange={setCapitalAllocation}
            max={100}
            step={5}
          />
          <p className="text-xs text-muted-foreground">
            Percentage of total balance available for trading.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
