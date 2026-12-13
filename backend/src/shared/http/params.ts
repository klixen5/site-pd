import { z } from 'zod'

export const id = z
  .string()
  .regex(/^[1-9]\d{0,18}$/)
  .refine((s) => BigInt(s) <= 9223372036854775807n)
export const text = z.string().trim().min(1).max(200)
