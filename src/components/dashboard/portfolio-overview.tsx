'use client'

import * as React from 'react'
import { ArrowUpRight } from 'lucide-react'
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

const chartData = [
  { date: '2024-01-01', value: 10000 },
  { date: '2024-01-02', value: 10200 },
  { date: '2024-01-03', value: 10100 },
  { date: '2024-01-04', value: 10400 },
  { date: '2024-01-05', value: 10300 },
  { date: '2024-01-06', value: 10600 },
  { date: '2024-01-07', value: 10800 },
]

const chartConfig = {
  value: {
    label: 'Portfolio Value',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig

export function PortfolioOverview() {
  return (
    <Card className="col-span-1 min-w-0 md:col-span-2">
      <CardHeader>
        <CardTitle>Portfolio Overview</CardTitle>
        <CardDescription>
          Total balance and equity curve
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex items-end justify-between">
          <div className="min-w-0">
            <div className="text-3xl font-bold">$10,800.00</div>
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-success">
              <ArrowUpRight className="size-4" />
              <span>+$800.00 (8.0%)</span>
              <span className="text-muted-foreground">24h PnL</span>
            </div>
          </div>
        </div>
        <div className="h-[200px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(5)}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" hideLabel />}
              />
              <Area
                dataKey="value"
                type="monotone"
                fill="url(#fillValue)"
                fillOpacity={0.4}
                stroke="var(--color-value)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}
