import { prisma } from '@/lib/prisma'

const groupId = 'final-demo'
const participants = [
  { id: 'final-demo-alex', name: 'Alex' },
  { id: 'final-demo-jamie', name: 'Jamie' },
  { id: 'final-demo-taylor', name: 'Taylor' },
]

async function seedDemo() {
  const expenseDate = new Date(new Date().toISOString().slice(0, 10))
  const group = {
    name: 'Monthly Budget Demo',
    currency: '$',
    currencyCode: 'USD',
    monthlyBudgetMinor: 50_000,
  }

  await prisma.$transaction(async (tx) => {
    await tx.group.upsert({
      where: { id: groupId },
      create: { id: groupId, ...group },
      update: group,
    })
    for (const { id, name } of participants) {
      await tx.participant.upsert({
        where: { id },
        create: { id, name, groupId },
        update: { name },
      })
    }

    const expenses = [
      { id: 'final-demo-lodging', title: 'Lodging', amount: 42_000 },
      { id: 'final-demo-groceries', title: 'Groceries', amount: 20_000 },
      {
        id: 'final-demo-reimbursement',
        title: 'Reimbursement',
        amount: 8_000,
        isReimbursement: true,
      },
    ]
    for (const { id, title, amount, isReimbursement = false } of expenses) {
      const expense = {
        groupId,
        expenseDate,
        title,
        amount,
        isReimbursement,
        paidById: participants[0].id,
      }
      const payees = isReimbursement ? [participants[1]] : participants
      await tx.expense.upsert({
        where: { id },
        create: {
          id,
          ...expense,
          paidFor: {
            createMany: {
              data: payees.map(({ id }) => ({ participantId: id })),
            },
          },
        },
        update: expense,
      })
    }
  })
  console.log('Monthly budget demo: /groups/final-demo/stats')
}

seedDemo()
  .catch((error: unknown) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
