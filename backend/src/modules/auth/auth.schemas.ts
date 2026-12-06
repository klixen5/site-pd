import * as z from 'zod'

const emailSchema = z.string()
  .trim()
  .toLowerCase()
  .max(254)
  .pipe(z.email())

export const registerSchema = z.object({
  email: emailSchema,
  name: z.string().trim().min(2).max(100),
  password: z.string().min(5).max(128)
})

export type RegisterData = z.infer<typeof registerSchema>

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1).max(128)
})

export type LoginData = z.infer<typeof loginSchema>