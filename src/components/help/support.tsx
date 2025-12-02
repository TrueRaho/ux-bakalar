'use client'

import * as React from 'react'
import { Mail } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function Support() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Need More Help?</CardTitle>
        <CardDescription>
          Our support team is here to assist you
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Mail className="size-5 text-primary" />
            </div>
            <div>
              <div className="font-semibold">Contact Support</div>
              <div className="text-sm text-muted-foreground">
                Get help from our team via email
              </div>
            </div>
          </div>
          <Button>
            support@cryptobot.com
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
