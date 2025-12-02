'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useTradingMode } from '@/lib/trading-mode-context'
import { cn } from '@/lib/utils'

type AppShellProps = {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps): React.JSX.Element {
  const pathname = usePathname()
  const { mode } = useTradingMode()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const spotNavItems = [
    { label: 'Dashboard', href: '/' },
    { label: 'Trading', href: '/trading' },
    { label: 'Spot History', href: '/history' },
    { label: 'API Keys', href: '/api-keys' },
    { label: 'Help', href: '/help' },
  ]

  const futuresNavItems = [
    { label: 'Dashboard', href: '/futures' },
    { label: 'Futures Trading', href: '/futures/trading' },
    { label: 'Futures Risk', href: '/futures/risk' },
    { label: 'Position Metrics', href: '/futures/position' },
    { label: 'API Keys', href: '/api-keys' },
    { label: 'Help', href: '/help' },
  ]

  const navItems = mode === 'spot' ? spotNavItems : futuresNavItems

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-md bg-gradient-to-br from-primary to-primary/60" />
                <span className="text-lg font-semibold">CryptoBot</span>
              </div>
              <div className="hidden items-center gap-1 md:flex">
                {navItems.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'relative px-3 py-2 text-sm font-medium transition-colors hover:text-foreground',
                        isActive
                          ? 'text-foreground'
                          : 'text-muted-foreground'
                      )}
                    >
                      {isActive && (
                        <span
                          className={cn(
                            'absolute inset-y-0 left-0 w-0.5 rounded-r',
                            mode === 'spot' ? 'bg-primary' : 'bg-warning'
                          )}
                        />
                      )}
                      {item.label}
                    </Link>
                  )
                })}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium',
                  mode === 'spot'
                    ? 'bg-primary/10 text-primary'
                    : 'bg-warning/10 text-warning'
                )}
              >
                {mode === 'spot' ? 'SPOT MODE' : 'FUTURES MODE'}
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md border border-border bg-background p-2 text-foreground transition-colors hover:bg-muted md:hidden"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                onClick={() => {
                  setIsMobileMenuOpen((prev) => !prev)
                }}
              >
                {isMobileMenuOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => {
              setIsMobileMenuOpen(false)
            }}
          />

          <div className="relative h-full w-full max-w-xs border-r border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="size-8 rounded-md bg-gradient-to-br from-primary to-primary/60" />
                <span className="text-lg font-semibold">CryptoBot</span>
              </div>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-md border border-border bg-background p-2 text-foreground transition-colors hover:bg-muted"
                aria-label="Close menu"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                }}
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-4">
              <div
                className={cn(
                  'inline-flex rounded-full px-3 py-1 text-xs font-medium',
                  mode === 'spot'
                    ? 'bg-primary/10 text-primary'
                    : 'bg-warning/10 text-warning'
                )}
              >
                {mode === 'spot' ? 'SPOT MODE' : 'FUTURES MODE'}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted',
                      isActive ? 'text-foreground' : 'text-muted-foreground'
                    )}
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    {isActive ? (
                      <span
                        className={cn(
                          'absolute inset-y-0 left-0 w-0.5 rounded-r',
                          mode === 'spot' ? 'bg-primary' : 'bg-warning'
                        )}
                      />
                    ) : null}
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      ) : null}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
