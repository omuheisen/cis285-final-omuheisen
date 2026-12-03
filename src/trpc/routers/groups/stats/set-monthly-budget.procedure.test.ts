import { Prisma } from '../../../../generated/prisma/client'
import { updateMonthlyBudget } from '../../../../lib/api'
import { createTRPCRouter } from '../../../init'
import { setMonthlyBudgetProcedure } from './set-monthly-budget.procedure'

jest.mock('../../../../lib/api', () => ({ updateMonthlyBudget: jest.fn() }))
// The caller bypasses serialization. Mock SuperJSON's ESM-only registration.
jest.mock('superjson', () => ({ registerCustom: jest.fn() }))

const updateBudget = jest.mocked(updateMonthlyBudget)
const caller = createTRPCRouter({
  setMonthlyBudget: setMonthlyBudgetProcedure,
}).createCaller({})

beforeEach(() => updateBudget.mockReset())

it.each([1, 50_000, 2_147_483_647])(
  'saves a valid budget of %s minor units',
  async (amountMinor) => {
    updateBudget.mockResolvedValue({ monthlyBudgetMinor: amountMinor })

    await expect(
      caller.setMonthlyBudget({ groupId: 'group', amountMinor }),
    ).resolves.toEqual({ amountMinor })
    expect(updateBudget).toHaveBeenCalledWith('group', amountMinor)
  },
)

it.each([undefined, null, '500', 0, -1, 1.5, 2_147_483_648, Infinity])(
  'rejects an invalid amount of %s before writing',
  async (amountMinor) => {
    await expect(
      caller.setMonthlyBudget({
        groupId: 'group',
        amountMinor: amountMinor as number,
      }),
    ).rejects.toMatchObject({ code: 'BAD_REQUEST' })
    expect(updateBudget).not.toHaveBeenCalled()
  },
)

it('reports a missing group as NOT_FOUND', async () => {
  updateBudget.mockRejectedValue(
    new Prisma.PrismaClientKnownRequestError('Missing group', {
      code: 'P2025',
      clientVersion: Prisma.prismaVersion.client,
    }),
  )
  await expect(
    caller.setMonthlyBudget({ groupId: 'unknown', amountMinor: 500 }),
  ).rejects.toMatchObject({ code: 'NOT_FOUND' })
})
