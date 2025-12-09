'use client'

import * as React from 'react'
import { ModeSwitchDialog } from '@/components/api-keys/mode-switch-dialog'
import { ApiConnectionStatus } from '@/components/api-keys/connection-status'
import { ApiCredentialsForm } from '@/components/api-keys/credentials-form'
import { TradingModeSelection } from '@/components/api-keys/mode-selection'

export default function ApiKeysPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
        <p className="text-muted-foreground">
          Manage your exchange API connections and trading mode
        </p>
      </div>

      <ApiConnectionStatus />
      <ApiCredentialsForm />
      <TradingModeSelection />

      <ModeSwitchDialog />
    </div>
  )
}
