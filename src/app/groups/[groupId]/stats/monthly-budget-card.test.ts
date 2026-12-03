import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createElement } from 'react'
import { getCurrencyFromGroup } from '../../../../lib/utils'
import { MonthlyBudgetCard } from './monthly-budget-card'

jest.mock('next-intl', () => ({
  useLocale: () => 'en-US',
  useTranslations: () => (key: string, values?: { amount?: string }) =>
    values?.amount ? `${key}: ${values.amount}` : key,
}))

const mockMutateAsync = jest.fn().mockResolvedValue({ amountMinor: 500 })

jest.mock('../../../../trpc/client', () => ({
  trpc: {
    useUtils: () => ({}),
    groups: {
      stats: {
        setMonthlyBudget: {
          useMutation: () => ({
            isPending: false,
            mutateAsync: mockMutateAsync,
          }),
        },
      },
    },
  },
}))

function renderBudget(
  amountMinor: number | null,
  spendingMinor: number,
  currencyCode = 'USD',
) {
  render(
    createElement(MonthlyBudgetCard, {
      groupId: 'group',
      currency: getCurrencyFromGroup({ currency: '$', currencyCode }),
      budget: { month: '2026-12', amountMinor, spendingMinor },
    }),
  )
}

it('shows a styled warning with the magnitude of overspending', () => {
  renderBudget(50_000, 62_000)

  expect(
    screen
      .getByText('overBudget: $120.00')
      .classList.contains('text-destructive'),
  ).toBe(true)
})

it.each([49_999, 50_000])(
  'shows no warning for spending of %s at or below budget',
  (spendingMinor) => {
    renderBudget(50_000, spendingMinor)

    expect(screen.queryByText(/^overBudget:/)).toBeNull()
  },
)

it('prompts to set a budget when the group has none', () => {
  renderBudget(null, 62_000)

  expect(screen.getByLabelText('setBudget')).toBeTruthy()
  expect(screen.queryByText(/^overBudget:/)).toBeNull()
})

it('validates a zero-decimal currency before sending integer minor units', async () => {
  renderBudget(null, 0, 'JPY')
  const input = screen.getByLabelText('setBudget')
  const save = screen.getByRole('button', { name: 'save' })

  fireEvent.change(input, { target: { value: '500.1' } })
  fireEvent.click(save)
  expect(screen.getByRole('alert').textContent).toBe('invalidAmount')
  expect(mockMutateAsync).not.toHaveBeenCalled()

  fireEvent.change(input, { target: { value: '500' } })
  fireEvent.click(save)
  await waitFor(() => expect(input).toHaveProperty('value', ''))
  expect(mockMutateAsync).toHaveBeenCalledWith({
    groupId: 'group',
    amountMinor: 500,
  })
})
