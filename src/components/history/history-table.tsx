'use client'

import * as React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const historyData = [
  {
    id: '1',
    pair: 'BTC/USDT',
    type: 'Buy',
    price: '42,500.00',
    amount: '0.15',
    total: '6,375.00',
    pnl: '+125.50',
    pnlPercent: '+1.96%',
    status: 'Completed',
    date: '2024-01-07 14:30',
    fee: '6.37',
  },
  {
    id: '2',
    pair: 'ETH/USDT',
    type: 'Sell',
    price: '2,250.00',
    amount: '2.5',
    total: '5,625.00',
    pnl: '+85.20',
    pnlPercent: '+1.51%',
    status: 'Completed',
    date: '2024-01-07 12:15',
    fee: '5.62',
  },
  {
    id: '3',
    pair: 'SOL/USDT',
    type: 'Buy',
    price: '98.50',
    amount: '50',
    total: '4,925.00',
    pnl: '-45.00',
    pnlPercent: '-0.91%',
    status: 'Completed',
    date: '2024-01-06 16:45',
    fee: '4.92',
  },
  {
    id: '4',
    pair: 'AVAX/USDT',
    type: 'Sell',
    price: '35.20',
    amount: '100',
    total: '3,520.00',
    pnl: '+110.00',
    pnlPercent: '+3.12%',
    status: 'Completed',
    date: '2024-01-06 09:20',
    fee: '3.52',
  },
  {
    id: '5',
    pair: 'DOT/USDT',
    type: 'Buy',
    price: '7.80',
    amount: '500',
    total: '3,900.00',
    pnl: '-25.50',
    pnlPercent: '-0.65%',
    status: 'Completed',
    date: '2024-01-05 11:10',
    fee: '3.90',
  },
]

export function HistoryTable() {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Trade History</CardTitle>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[140px]">
                <SelectValue placeholder="Pair" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pairs</SelectItem>
                <SelectItem value="btc">BTC/USDT</SelectItem>
                <SelectItem value="eth">ETH/USDT</SelectItem>
                <SelectItem value="sol">SOL/USDT</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[140px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="buy">Buy</SelectItem>
                <SelectItem value="sell">Sell</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="30">
              <SelectTrigger className="w-full sm:w-[140px]">
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="90">Last 90 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Pair</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">PnL</TableHead>
              <TableHead className="text-right">Fee</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {historyData.map((trade) => (
              <TableRow key={trade.id} className="group cursor-pointer">
                <TableCell className="text-muted-foreground">
                  {trade.date}
                </TableCell>
                <TableCell className="font-medium">{trade.pair}</TableCell>
                <TableCell>
                  <Badge
                    variant={trade.type === 'Buy' ? 'default' : 'secondary'}
                    className="w-12 justify-center"
                  >
                    {trade.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">${trade.price}</TableCell>
                <TableCell className="text-right">{trade.amount}</TableCell>
                <TableCell className="text-right">${trade.total}</TableCell>
                <TableCell className={cn(
                  "text-right font-medium",
                  trade.pnl.startsWith('+') ? "text-success" : "text-destructive"
                )}>
                  {trade.pnl}
                  <span className="ml-1 text-xs text-muted-foreground">
                    ({trade.pnlPercent})
                  </span>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  ${trade.fee}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
