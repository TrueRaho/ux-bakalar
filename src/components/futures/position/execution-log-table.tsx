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

const executionLog = [
  { time: '2024-01-07 14:30', action: 'Position Opened', reason: 'Entry signal triggered', type: 'open' },
  { time: '2024-01-07 12:15', action: 'Margin Added', reason: 'Low margin ratio alert', type: 'margin' },
  { time: '2024-01-06 18:45', action: 'Partial Close', reason: 'Take profit level reached', type: 'close' },
  { time: '2024-01-06 09:20', action: 'Position Adjusted', reason: 'Risk management rule', type: 'adjust' },
  { time: '2024-01-05 16:10', action: 'Stop Loss Updated', reason: 'Trailing stop activated', type: 'adjust' },
]

export function ExecutionLogTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Execution Log</CardTitle>
        <CardDescription>
          Recent position management actions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Reason</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {executionLog.map((entry, i) => (
              <TableRow key={i}>
                <TableCell className="text-muted-foreground">
                  {entry.time}
                </TableCell>
                <TableCell className="font-medium">
                  {entry.action}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {entry.reason}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
