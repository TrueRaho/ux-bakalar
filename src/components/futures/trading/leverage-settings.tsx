'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function LeverageSettings() {
  const [leverage, setLeverage] = React.useState([5])
  const [marginMode, setMarginMode] = React.useState('isolated')

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leverage Settings</CardTitle>
        <CardDescription>
          Control your position size multiplier
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Label>Margin Mode</Label>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={marginMode === 'cross' ? 'default' : 'outline'}
                size="sm"
                className="flex-1 sm:flex-none"
                onClick={() => setMarginMode('cross')}
              >
                Cross
              </Button>
              <Button
                variant={marginMode === 'isolated' ? 'default' : 'outline'}
                size="sm"
                className="flex-1 sm:flex-none"
                onClick={() => setMarginMode('isolated')}
              >
                Isolated
              </Button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {marginMode === 'cross'
              ? 'All available balance is used as margin. Higher risk of total liquidation.'
              : 'Only allocated margin is at risk. Recommended for beginners.'}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Max Leverage</Label>
            <Badge variant="secondary" className="bg-warning/10 text-warning">
              {leverage}x
            </Badge>
          </div>
          <Slider
            value={leverage}
            onValueChange={setLeverage}
            min={1}
            max={10}
            step={1}
            className="[&_[role=slider]]:border-warning [&_.bg-primary]:bg-warning"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1x (Safe)</span>
            <span>10x (High Risk)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
