import * as z from 'zod'


export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  name: z.string().trim().min(2).max(100),
  password: z.string().min(5).max(128)
})

export type RegisterData = z.infer<typeof registerSchema>