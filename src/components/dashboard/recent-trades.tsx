'use client'

import * as React from 'react'
import Link from 'next/link'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const recentTrades = [
  { pair: 'BTC/USDT', action: 'Buy', result: '+2.5%', time: '2h ago', type: 'profit' },
  { pair: 'ETH/USDT', action: 'Sell', result: '+1.2%', time: '5h ago', type: 'profit' },
  { pair: 'SOL/USDT', action: 'Buy', result: '-0.8%', time: '1d ago', type: 'loss' },
  { pair: 'AVAX/USDT', action: 'Sell', result: '+3.1%', time: '1d ago', type: 'profit' },
  { pair: 'DOT/USDT', action: 'Buy', result: '-1.5%', time: '2d ago', type: 'loss' },
]

export function RecentSpotTrades() {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <CardTitle>Recent Spot Trades</CardTitle>
          <CardDescription>
            Latest 5 executed trades
          </CardDescription>
        </div>
        <Button variant="outline" size="sm" className="w-full sm:w-auto" asChild>
          <Link href="/history">View All Trades</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pair</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Result</TableHead>
              <TableHead className="text-right">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTrades.map((trade, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{trade.pair}</TableCell>
                <TableCell>
                  <Badge variant={trade.action === 'Buy' ? 'default' : 'secondary'}>
                    {trade.action}
                  </Badge>
                </TableCell>
                <TableCell className={trade.type === 'profit' ? 'text-success' : 'text-destructive'}>
                  {trade.result}
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {trade.time}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
