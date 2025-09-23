import { z } from 'zod'

export const zodSchema = z.object({
  name: z.string().min(3, {
    message: 'Name should be at least 3 characters'
  }).max(30, {
    message: 'Name shouldn`t be longer than 30 characters'
  }),
  age: z.coerce.number().int().min(0).max(99),
  sex: z.string().optional()
})

export type TZodSchema = z.infer<typeof zodSchema>