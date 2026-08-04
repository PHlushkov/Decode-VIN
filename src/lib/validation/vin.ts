import { z } from 'zod'

const VIN_ALLOWED_PATTERN = /^[A-HJ-NPR-Z0-9]+$/i

export const vinSchema = z.object({
  vin: z
    .string()
    .trim()
    .min(1, 'VIN cannot be empty')
    .max(17, 'VIN must be at most 17 characters')
    .regex(
      VIN_ALLOWED_PATTERN,
      'VIN contains forbidden characters (I, O, Q and special symbols are not allowed)',
    ),
})

export type VinFormValues = z.infer<typeof vinSchema>

export const validateVin = (vin: string) => vinSchema.safeParse({ vin })
