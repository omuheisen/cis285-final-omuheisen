'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Currency } from '@/lib/currency'
import { monthlyBudgetInputSchema } from '@/lib/schemas'
import {
  amountAsMinorUnits,
  formatAmountAsDecimal,
  formatCurrency,
} from '@/lib/utils'
import { trpc } from '@/trpc/client'
import { useLocale, useTranslations } from 'next-intl'
import { useId, useState, type FormEvent } from 'react'

type Props = {
  groupId: string
  currency: Currency
  budget: { month: string; amountMinor: number | null; spendingMinor: number }
}

export function MonthlyBudgetCard({ groupId, currency, budget }: Props) {
  const t = useTranslations('Stats.MonthlyBudget')
  const locale = useLocale()
  const inputId = useId()
  const utils = trpc.useUtils()
  const mutation = trpc.groups.stats.setMonthlyBudget.useMutation({
    onSuccess: () => utils.groups.stats.overview.invalidate({ groupId }),
  })
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<'invalidAmount' | 'saveError' | null>(null)

  const { amountMinor, spendingMinor } = budget
  const savedAmount =
    amountMinor === null ? '' : formatAmountAsDecimal(amountMinor, currency)
  const amount = draft ?? savedAmount
  const formatAmount = (minor: number) =>
    formatCurrency(currency, minor, locale)
  const month = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${budget.month}-01T00:00:00Z`))
  const overage = amountMinor === null ? 0 : spendingMinor - amountMinor

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (mutation.isPending) return

    const decimal = amount.trim().replace(',', '.')
    const precision = decimal.split('.')[1]?.length ?? 0
    if (
      !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(decimal) ||
      precision > currency.decimal_digits
    ) {
      setError('invalidAmount')
      return
    }

    const input = monthlyBudgetInputSchema.safeParse({
      groupId,
      amountMinor: amountAsMinorUnits(Number(decimal), currency),
    })
    if (!input.success) {
      setError('invalidAmount')
      return
    }

    setError(null)
    try {
      await mutation.mutateAsync(input.data)
      setDraft(null)
    } catch {
      setError('saveError')
    }
  }

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>{t('title', { month })}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div aria-live="polite">
          <p>
            {amountMinor === null
              ? t('spendingOnly', { spending: formatAmount(spendingMinor) })
              : t('comparison', {
                  spending: formatAmount(spendingMinor),
                  budget: formatAmount(amountMinor),
                })}
          </p>
          {overage > 0 && (
            <p className="font-semibold text-destructive">
              {t('overBudget', { amount: formatAmount(overage) })}
            </p>
          )}
        </div>
        <form onSubmit={submit} className="space-y-2">
          <Label htmlFor={inputId}>
            {t(amountMinor === null ? 'setBudget' : 'budgetLabel', {
              currency: currency.code || currency.symbol,
            })}
          </Label>
          <div className="flex items-center gap-2">
            <Input
              id={inputId}
              className="max-w-48"
              inputMode="decimal"
              value={amount}
              disabled={mutation.isPending}
              aria-invalid={error === 'invalidAmount'}
              aria-describedby={error ? `${inputId}-error` : undefined}
              onChange={(event) => {
                setDraft(event.target.value)
                setError(null)
              }}
            />
            <Button type="submit" disabled={mutation.isPending}>
              {t(mutation.isPending ? 'saving' : 'save')}
            </Button>
          </div>
          {error && (
            <p
              id={`${inputId}-error`}
              role="alert"
              className="text-sm text-destructive"
            >
              {t(error)}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
