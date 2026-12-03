import { Prisma } from '@/generated/prisma/client'
import { updateMonthlyBudget } from '@/lib/api'
import { monthlyBudgetInputSchema } from '@/lib/schemas'
import { baseProcedure } from '@/trpc/init'
import { TRPCError } from '@trpc/server'

export const setMonthlyBudgetProcedure = baseProcedure
  .input(monthlyBudgetInputSchema)
  .mutation(async ({ input: { groupId, amountMinor } }) => {
    try {
      const group = await updateMonthlyBudget(groupId, amountMinor)
      return { amountMinor: group.monthlyBudgetMinor }
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new TRPCError({ code: 'NOT_FOUND', cause: error })
      }
      throw error
    }
  })
