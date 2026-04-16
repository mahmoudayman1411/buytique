  import { z } from "zod"
  
  export const logInSchema = z.object({


  email: z
    .string()
    .email("Invalid email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(
      /^(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter and one number"
    ),
})


export type logInType = z.infer<typeof logInSchema>