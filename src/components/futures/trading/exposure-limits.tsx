'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ExposureLimits() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Exposure Limits</CardTitle>
        <CardDescription>
          Set maximum risk thresholds
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="daily-loss">Daily Futures Loss Limit ($)</Label>
            <Input
              id="daily-loss"
              type="number"
              placeholder="1000"
              defaultValue="1000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="max-position">Max Position Size ($)</Label>
            <Input
              id="max-position"
              type="number"
              placeholder="5000"
              defaultValue="5000"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="max-exposure">Max Futures Exposure (%)</Label>
          <Input
            id="max-exposure"
            type="number"
            placeholder="50"
            defaultValue="50"
          />
          <p className="text-xs text-muted-foreground">
            Maximum percentage of total balance allocated to futures
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
