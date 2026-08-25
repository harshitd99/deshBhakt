import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters long"),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters long"),

  role: z.enum(["volunteer", "ngo"], {
    message: "Please select a valid role",
  }),
});

export type RegisterInput = z.infer<typeof registerSchema>;