import { PrismaClient } from '@prisma/client'

// Avoid creating multiple instances of PrismaClient in development
const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // You can remove this line if you don't want SQL logs in console
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
