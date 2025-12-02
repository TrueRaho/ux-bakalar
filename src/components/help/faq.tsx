'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export function FAQ() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Frequently Asked Questions</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              How do I switch between Spot and Futures mode?
            </AccordionTrigger>
            <AccordionContent>
              Go to the API Keys page and use the "Trading Mode Selection" section. Switching to Futures mode requires confirmation as it involves additional risks. You can switch back to Spot mode at any time.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>
              What happens if my margin ratio gets too low?
            </AccordionTrigger>
            <AccordionContent>
              If your margin ratio falls below your configured threshold (default 50%), the bot will automatically reduce your position size to prevent liquidation. You'll receive alerts when your margin ratio is in the warning zone (below 60%).
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>
              Can I manually close positions?
            </AccordionTrigger>
            <AccordionContent>
              Yes, you can manually close positions at any time through your exchange's interface. The bot will detect the closure and adjust its strategy accordingly. However, manual intervention may affect the bot's performance tracking.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger>
              How does the bot handle high volatility?
            </AccordionTrigger>
            <AccordionContent>
              In Spot mode, the bot can be configured to skip trading during extreme volatility to protect your capital. In Futures mode, it may reduce position sizes or avoid new entries when volatility exceeds safe thresholds. You can adjust these settings in the Trading Settings page.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger>
              What are funding rates and how do they affect me?
            </AccordionTrigger>
            <AccordionContent>
              Funding rates are periodic payments (usually every 8 hours) between long and short position holders in futures markets. If the rate is positive, longs pay shorts. If negative, shorts pay longs. The bot monitors funding rates and can avoid positions during unfavorable funding periods if configured.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6">
            <AccordionTrigger>
              Is my API key secure?
            </AccordionTrigger>
            <AccordionContent>
              Your API keys are stored securely and encrypted. The bot only requires trading permissions - never enable withdrawal permissions on your API keys. Always use IP whitelisting on your exchange for additional security.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger>
              What's the difference between Cross and Isolated margin?
            </AccordionTrigger>
            <AccordionContent>
              Cross margin uses your entire account balance as collateral for all positions, while Isolated margin only risks the allocated amount for each position. Isolated is safer for beginners as it limits potential losses to the margin allocated to that specific position.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-8">
            <AccordionTrigger>
              How do I contact support?
            </AccordionTrigger>
            <AccordionContent>
              For technical support, feature requests, or general inquiries, please use the contact button below to reach our support team. We typically respond within 24 hours.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  )
}
