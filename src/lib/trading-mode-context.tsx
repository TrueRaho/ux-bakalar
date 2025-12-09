'use client'

import * as React from 'react'

type TradingMode = 'spot' | 'futures'

type TradingModeContextType = {
  mode: TradingMode
  setMode: (mode: TradingMode) => void
  showModeWarning: boolean
  setShowModeWarning: (show: boolean) => void
  isBotRunning: boolean
  toggleBot: () => void
}

const TradingModeContext = React.createContext<TradingModeContextType | null>(null)

export function useTradingMode() {
  const context = React.useContext(TradingModeContext)
  if (!context) {
    throw new Error('useTradingMode must be used within TradingModeProvider')
  }
  return context
}

export function TradingModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = React.useState<TradingMode>('spot')
  const [showModeWarning, setShowModeWarning] = React.useState(false)
  const [isBotRunning, setIsBotRunning] = React.useState(false)

  const toggleBot = () => setIsBotRunning((prev) => !prev)

  return (
    <TradingModeContext.Provider
      value={{ 
        mode, 
        setMode, 
        showModeWarning, 
        setShowModeWarning,
        isBotRunning,
        toggleBot
      }}
    >
      {children}
    </TradingModeContext.Provider>
  )
}
