import { z } from "zod";

export const usernameValidation = z
  .string()
  .min(3, "Username must be atleast 3 character")
  .max(20, "Username must be less than 20 character")
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Username can only contain letters, numbers, and underscores",
  );

export const signUpSchema = z.object({
  username: usernameValidation,
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be atleast 8 character"),
});
