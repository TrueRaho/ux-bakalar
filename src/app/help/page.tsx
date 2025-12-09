'use client'

import * as React from 'react'
import { SpotGuide } from '@/components/help/spot-guide'
import { FuturesGuide } from '@/components/help/futures-guide'
import { KeyConcepts } from '@/components/help/key-concepts'
import { FAQ } from '@/components/help/faq'
import { Support } from '@/components/help/support'

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Help & Documentation</h1>
        <p className="text-muted-foreground">
          Learn how the trading bot works and get answers to common questions
        </p>
      </div>

      <SpotGuide />
      <FuturesGuide />
      <KeyConcepts />
      <FAQ />
      <Support />
    </div>
  )
}
