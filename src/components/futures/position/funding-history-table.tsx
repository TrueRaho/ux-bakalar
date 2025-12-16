'use client'

import * as React from 'react'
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
import { cn } from '@/lib/utils'

const fundingHistory = [
  { time: '2024-01-07 16:00', rate: -0.0125, payment: -1.56, type: 'paid' },
  { time: '2024-01-07 08:00', rate: -0.0098, payment: -1.23, type: 'paid' },
  { time: '2024-01-07 00:00', rate: 0.0045, payment: 0.56, type: 'received' },
  { time: '2024-01-06 16:00', rate: 0.0032, payment: 0.40, type: 'received' },
  { time: '2024-01-06 08:00', rate: -0.0067, payment: -0.84, type: 'paid' },
]

export function FundingHistoryTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Funding Payment History</CardTitle>
        <CardDescription>
          Recent funding rate payments
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead className="text-right">Rate</TableHead>
              <TableHead className="text-right">Payment</TableHead>
              <TableHead className="text-right">Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fundingHistory.map((entry, i) => (
              <TableRow key={i}>
                <TableCell className="text-muted-foreground">
                  {entry.time}
                </TableCell>
                <TableCell className={cn(
                  "text-right font-medium",
                  entry.rate >= 0 ? "text-success" : "text-destructive"
                )}>
                  {entry.rate >= 0 ? '+' : ''}{(entry.rate * 100).toFixed(4)}%
                </TableCell>
                <TableCell className={cn(
                  "text-right font-medium",
                  entry.payment >= 0 ? "text-success" : "text-destructive"
                )}>
                  {entry.payment >= 0 ? '+' : ''}{entry.payment.toFixed(2)} USDT
                </TableCell>
                <TableCell className="text-right">
                  <Badge
                    variant="secondary"
                    className={cn(
                      entry.type === 'received'
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    )}
                  >
                    {entry.type === 'received' ? 'Received' : 'Paid'}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
