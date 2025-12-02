'use client'

import * as React from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function BehaviourRules() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Behaviour Rules</CardTitle>
        <CardDescription>
          Define how the bot should react to market conditions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col space-y-1">
            <Label>Skip trading during extreme volatility</Label>
            <span className="text-xs text-muted-foreground">
              Automatically pauses new entries when VIX is high
            </span>
          </div>
          <Switch defaultChecked />
        </div>
        
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-col space-y-1">
            <Label>Pause trading at Daily Loss Limit</Label>
            <span className="text-xs text-muted-foreground">
              Stops all activity if daily loss limit is reached
            </span>
          </div>
          <Switch defaultChecked />
        </div>
      </CardContent>
    </Card>
  )
}
