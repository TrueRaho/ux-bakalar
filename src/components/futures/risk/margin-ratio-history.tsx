'use client'

import * as React from 'react'
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

const marginHistoryData = [
  { time: '00:00', ratio: 65 },
  { time: '04:00', ratio: 62 },
  { time: '08:00', ratio: 58 },
  { time: '12:00', ratio: 52 },
  { time: '16:00', ratio: 48 },
  { time: '20:00', ratio: 45 },
  { time: '24:00', ratio: 45 },
]

const chartConfig = {
  ratio: {
    label: 'Margin Ratio',
    color: 'hsl(var(--warning))',
  },
} satisfies ChartConfig

export function MarginRatioHistory() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Margin Ratio History</CardTitle>
        <CardDescription>
          24-hour margin ratio trend
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <AreaChart data={marginHistoryData}>
              <defs>
                <linearGradient id="fillRatio" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-ratio)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-ratio)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="time"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" hideLabel />}
              />
              <Area
                dataKey="ratio"
                type="monotone"
                fill="url(#fillRatio)"
                fillOpacity={0.4}
                stroke="var(--color-ratio)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}
