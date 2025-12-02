'use client'

import * as React from 'react'
import { AlertTriangle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useTradingMode } from '@/lib/trading-mode-context'

export function ModeSwitchDialog() {
  const router = useRouter()
  const { showModeWarning, setShowModeWarning, setMode } = useTradingMode()

  const handleConfirm = () => {
    setMode('futures')
    setShowModeWarning(false)
    router.push('/futures')
  }

  const handleCancel = () => {
    setShowModeWarning(false)
  }

  return (
    <AlertDialog open={showModeWarning} onOpenChange={setShowModeWarning}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader>
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-warning/10">
            <AlertTriangle className="size-6 text-warning" />
          </div>
          <AlertDialogTitle className="text-center text-xl">
            Enable Futures Mode?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-base">
            Futures trading carries significant liquidation risk. Your funds can be lost if the market moves against your position. Only proceed if you understand the risks involved.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col gap-2 sm:flex-col">
          <AlertDialogAction
            onClick={handleConfirm}
            className="bg-warning text-warning-foreground hover:bg-warning/90"
          >
            I Understand, Enable Futures
          </AlertDialogAction>
          <AlertDialogCancel onClick={handleCancel}>
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
