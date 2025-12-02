'use client'

import * as React from 'react'
import { CheckCircle2, XCircle, RefreshCw, Loader2 } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function ApiConnectionStatus() {
  const [isConnected, setIsConnected] = React.useState(true)
  const [isLoading, setIsLoading] = React.useState(false)

  const handleRevalidate = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>API Connection Status</CardTitle>
        <CardDescription>
          Current connection to your exchange
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-lg bg-muted">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="currentColor"
              >
                <path d="M16.624 13.9202l2.7175 2.7154-7.353 7.353-7.353-7.352 2.7175-2.7164 4.6355 4.6595 4.6356-4.6595zm4.6366-4.6366L24 12l-2.7154 2.7164L18.5682 12l2.6924-2.7164zm-9.272.001l2.7163 2.6914-2.7164 2.7174v-.001L9.2721 12l2.7164-2.7154zm-9.2722-.001L5.4088 12l-2.6914 2.6924L0 12l2.7164-2.7164zM11.9885.0115l7.353 7.329-2.7174 2.7154-4.6356-4.6356-4.6355 4.6595-2.7174-2.7154 7.353-7.353z" />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Binance</div>
              <div className="text-sm text-muted-foreground">
                Main trading account
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isConnected ? (
              <>
                <CheckCircle2 className="size-5 text-success" />
                <Badge variant="secondary" className="bg-success/10 text-success">
                  Connected
                </Badge>
              </>
            ) : (
              <>
                <XCircle className="size-5 text-destructive" />
                <Badge variant="secondary" className="bg-destructive/10 text-destructive">
                  Error
                </Badge>
              </>
            )}
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full gap-2"
          onClick={handleRevalidate}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <RefreshCw className="size-4" />
          )}
          Revalidate Keys
        </Button>
      </CardContent>
    </Card>
  )
}
