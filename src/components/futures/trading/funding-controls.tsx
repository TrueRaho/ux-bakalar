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
import { Badge } from '@/components/ui/badge'

export function FundingControls() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Funding Controls</CardTitle>
        <CardDescription>
          Manage funding rate exposure
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between space-x-4">
          <div className="flex flex-col space-y-1">
            <Label>Avoid negative funding periods</Label>
            <span className="text-xs text-muted-foreground">
              Close positions before negative funding events
            </span>
          </div>
          <Switch />
        </div>

        <div className="space-y-2">
          <Label htmlFor="max-funding">Maximum Allowed Funding Rate (%)</Label>
          <Input
            id="max-funding"
            type="number"
            placeholder="0.05"
            defaultValue="0.05"
            step="0.01"
          />
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Current rate: -0.0125%</span>
            <Badge variant="secondary" className="bg-destructive/10 text-destructive">
              Negative
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
